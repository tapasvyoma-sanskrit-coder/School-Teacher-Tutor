import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  CheckCircle2,
  MessageSquareText,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  ADMIN_EMAILS,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { BLUEPRINT_LIMITS, sanitizeAdminModeration } from '../lib/validation';
import type {
  FeedbackCategory,
  FeedbackEntry,
  FeedbackStatus,
  UserProfile,
  UserType,
} from '../types/community';

type AdminSubTab = 'users' | 'feedback';

const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  correction: 'Correction',
  translation: 'Translation',
  grammar: 'Grammar',
  feedback: 'General Feedback',
};

const STATUS_STYLE: Record<FeedbackStatus, string> = {
  open: 'bg-amber-50 text-amber-800 border-amber-200',
  reviewed: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  resolved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

function formatDate(ts: { toDate?: () => Date } | null | undefined): string {
  if (!ts || typeof ts.toDate !== 'function') return '—';
  try {
    return ts.toDate().toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

export const AdminDashboardView: React.FC = () => {
  const { authReady, user, isAdmin, openAuthModal } = useAuth();

  const [subTab, setSubTab] = useState<AdminSubTab>('users');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | FeedbackStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FeedbackCategory>('all');

  const [draftStatuses, setDraftStatuses] = useState<Record<string, FeedbackStatus>>({});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const loadAdminData = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setLoading(true);
    setActionError(null);
    try {
      const usersQuery = query(
        collection(db, 'users'),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const usersSnap = await getDocs(usersQuery);
      const loadedUsers: UserProfile[] = usersSnap.docs.map(
        (d) => d.data() as UserProfile
      );
      setUsers(loadedUsers);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'users');
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
      setLoading(false);
      return;
    }

    try {
      const feedbackQuery = query(
        collection(db, 'feedback'),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const feedbackSnap = await getDocs(feedbackQuery);
      const loadedFeedback: FeedbackEntry[] = feedbackSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<FeedbackEntry, 'id'>),
      }));
      setFeedbackList(loadedFeedback);

      const nextStatuses: Record<string, FeedbackStatus> = {};
      const nextNotes: Record<string, string> = {};
      for (const item of loadedFeedback) {
        nextStatuses[item.id] = item.status;
        nextNotes[item.id] = item.adminNote ?? '';
      }
      setDraftStatuses(nextStatuses);
      setDraftNotes(nextNotes);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'feedback');
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    } finally {
      setLoading(false);
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  const feedbackCountByUid = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of feedbackList) {
      counts[entry.authorUid] = (counts[entry.authorUid] ?? 0) + 1;
    }
    return counts;
  }, [feedbackList]);

  const filteredUsers = useMemo(() => {
    const term = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.userType !== roleFilter) return false;
      if (!term) return true;
      return (
        u.fullName.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.schoolName.toLowerCase().includes(term) ||
        u.classGrade.toLowerCase().includes(term)
      );
    });
  }, [roleFilter, userSearch, users]);

  const filteredFeedback = useMemo(() => {
    return feedbackList.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [categoryFilter, feedbackList, statusFilter]);

  const kpis = useMemo(() => {
    const teachers = users.filter((u) => u.userType === 'teacher').length;
    const studentsParents = users.length - teachers;
    const openFeedback = feedbackList.filter((f) => f.status === 'open').length;
    const resolvedFeedback = feedbackList.filter(
      (f) => f.status === 'resolved'
    ).length;
    return {
      totalUsers: users.length,
      teachers,
      studentsParents,
      openFeedback,
      resolvedFeedback,
    };
  }, [feedbackList, users]);

  if (fatalError) {
    throw fatalError;
  }

  if (!authReady) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
        Verifying admin session...
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 text-amber-800 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900">
            Admin Access Restricted
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            This dashboard is restricted to designated administrator accounts (
            <span className="font-semibold">{ADMIN_EMAILS.join(' or ')}</span>).
            {user ? ` Currently signed in as ${user.email}.` : ''}
          </p>
          {!user && (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Sign In as Admin
            </button>
          )}
        </div>
      </div>
    );
  }

  const handleSaveModeration = async (item: FeedbackEntry) => {
    setActionError(null);
    setSavedId(null);

    const nextStatus = draftStatuses[item.id] ?? item.status;
    const nextNote = draftNotes[item.id] ?? '';
    const check = sanitizeAdminModeration(nextStatus, nextNote);
    if (check.error || !check.status || check.adminNote === undefined) {
      setActionError(check.error ?? 'Invalid moderation input.');
      return;
    }

    setSavingId(item.id);
    const path = `feedback/${item.id}`;
    try {
      await updateDoc(doc(db, 'feedback', item.id), {
        status: check.status,
        adminNote: check.adminNote,
        updatedAt: serverTimestamp(),
      });
      setFeedbackList((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? {
                ...entry,
                status: check.status!,
                adminNote: check.adminNote!,
              }
            : entry
        )
      );
      setSavedId(item.id);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteFeedback = async (id: string) => {
    const path = `feedback/${id}`;
    try {
      await deleteDoc(doc(db, 'feedback', id));
      setConfirmDeleteId(null);
      setFeedbackList((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-900">
            <ShieldCheck className="w-4 h-4" />
            Verified Admin Console ({user?.email})
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Registered Users & Corrections Moderation
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Review every registered student, teacher, and parent record and
            respond to lesson corrections.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadAdminData()}
          disabled={loading}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Refreshing...' : 'Refresh Records'}
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-medium text-slate-500">Total Users</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {kpis.totalUsers}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-medium text-slate-500">Teachers</div>
          <div className="text-2xl font-bold text-indigo-900 mt-1 tabular-nums">
            {kpis.teachers}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-medium text-slate-500">
            Students & Parents
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {kpis.studentsParents}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-medium text-slate-500">
            Open Corrections
          </div>
          <div className="text-2xl font-bold text-amber-700 mt-1 tabular-nums">
            {kpis.openFeedback}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 col-span-2 sm:col-span-1">
          <div className="text-xs font-medium text-slate-500">Resolved</div>
          <div className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
            {kpis.resolvedFeedback}
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('users')}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
            subTab === 'users'
              ? 'bg-indigo-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4" />
          Registered Users ({users.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('feedback')}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
            subTab === 'feedback'
              ? 'bg-indigo-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <MessageSquareText className="w-4 h-4" />
          Feedback & Corrections ({feedbackList.length})
        </button>
      </div>

      {actionError && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800"
        >
          {actionError}
        </div>
      )}

      {subTab === 'users' ? (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search by name, email, school, or class..."
                aria-label="Search registered users"
                className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | UserType)}
              aria-label="Filter users by role"
              className="min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg cursor-pointer"
            >
              <option value="all">All Roles</option>
              <option value="student">Students Only</option>
              <option value="teacher">Teachers Only</option>
              <option value="parent">Parents Only</option>
            </select>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No matching user records found.
            </div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {filteredUsers.map((u) => (
                  <article
                    key={u.uid}
                    className="rounded-xl border border-slate-200 p-4 space-y-2 bg-slate-50/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {u.fullName}
                        </div>
                        <div className="text-xs text-slate-600 break-all">
                          {u.email}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold capitalize text-slate-700 shrink-0">
                        {u.userType}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                      <div>
                        <span className="text-slate-400">Class:</span>{' '}
                        <span className="font-medium text-slate-800">
                          {u.classGrade}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">Lang:</span>{' '}
                        <span className="font-medium text-slate-800 capitalize">
                          {u.preferredLanguage}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-400">School:</span>{' '}
                        <span className="font-medium text-slate-800">
                          {u.schoolName || '—'}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">Joined:</span>{' '}
                        {formatDate(u.createdAt)}
                      </div>
                      <div>
                        <span className="text-slate-400">Feedback:</span>{' '}
                        <span className="font-semibold tabular-nums">
                          {feedbackCountByUid[u.uid] ?? 0}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                      <th className="py-3 pr-4 font-semibold">User</th>
                      <th className="py-3 px-3 font-semibold">Role</th>
                      <th className="py-3 px-3 font-semibold">Class / Level</th>
                      <th className="py-3 px-3 font-semibold">School</th>
                      <th className="py-3 px-3 font-semibold">Language</th>
                      <th className="py-3 px-3 font-semibold">Registered</th>
                      <th className="py-3 px-3 font-semibold">Last Login</th>
                      <th className="py-3 pl-3 font-semibold text-right">
                        Feedback
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.map((u) => (
                      <tr key={u.uid} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4">
                          <div className="font-semibold text-slate-900">
                            {u.fullName}
                          </div>
                          <div className="text-slate-500">{u.email}</div>
                        </td>
                        <td className="py-3 px-3 capitalize font-medium text-slate-700">
                          {u.userType}
                        </td>
                        <td className="py-3 px-3 text-slate-700">
                          {u.classGrade}
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          {u.schoolName || '—'}
                        </td>
                        <td className="py-3 px-3 capitalize text-slate-700">
                          {u.preferredLanguage}
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                          {formatDate(u.createdAt)}
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                          {formatDate(u.lastLoginAt)}
                        </td>
                        <td className="py-3 pl-3 text-right font-semibold text-slate-900 tabular-nums">
                          {feedbackCountByUid[u.uid] ?? 0}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      ) : (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | FeedbackStatus)
              }
              aria-label="Filter feedback by status"
              className="min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="reviewed">Reviewed</option>
              <option value="resolved">Resolved</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'all' | FeedbackCategory)
              }
              aria-label="Filter feedback by category"
              className="min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="correction">Correction</option>
              <option value="translation">Translation</option>
              <option value="grammar">Grammar</option>
              <option value="feedback">General Feedback</option>
            </select>
          </div>

          {filteredFeedback.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No comments or corrections match the selected filters.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFeedback.map((item) => {
                const draftStatus = draftStatuses[item.id] ?? item.status;
                const draftNote = draftNotes[item.id] ?? '';
                const isConfirming = confirmDeleteId === item.id;

                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3 bg-slate-50/40"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-semibold text-indigo-900 font-devanagari">
                          {item.chapterTitle}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-semibold text-slate-800">
                            {item.authorName}
                          </span>
                          <span>({item.authorEmail})</span>
                          <span>•</span>
                          <span>{CATEGORY_LABELS[item.category]}</span>
                          {item.sectionOrPage && (
                            <>
                              <span>•</span>
                              <span className="font-medium text-slate-800">
                                {item.sectionOrPage}
                              </span>
                            </>
                          )}
                          <span>•</span>
                          <span>{formatDate(item.createdAt)}</span>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold capitalize ${STATUS_STYLE[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <p className="text-sm text-slate-900 whitespace-pre-wrap leading-relaxed bg-white rounded-lg border border-slate-200 p-3 font-devanagari">
                      {item.message}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start pt-1">
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Review Status
                        </label>
                        <select
                          value={draftStatus}
                          onChange={(e) =>
                            setDraftStatuses((prev) => ({
                              ...prev,
                              [item.id]: e.target.value as FeedbackStatus,
                            }))
                          }
                          aria-label={`Status for ${item.authorName}`}
                          className="w-full min-h-[44px] px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg cursor-pointer"
                        >
                          <option value="open">Open</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </div>

                      <div className="md:col-span-9">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Teacher / Admin Reply Note
                        </label>
                        <textarea
                          rows={2}
                          maxLength={BLUEPRINT_LIMITS.ADMIN_NOTE_MAX}
                          value={draftNote}
                          onChange={(e) =>
                            setDraftNotes((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          placeholder="Write an optional reply or note visible to the student/teacher..."
                          className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg resize-y"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={savingId === item.id}
                          onClick={() => void handleSaveModeration(item)}
                          className="min-h-[44px] px-4 py-2 rounded-lg bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {savingId === item.id ? 'Saving...' : 'Save Update'}
                        </button>
                        {savedId === item.id && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                            <CheckCircle2 className="w-4 h-4" />
                            Updated
                          </span>
                        )}
                      </div>

                      {isConfirming ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleDeleteFeedback(item.id)}
                            className="min-h-[44px] px-3 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-700 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="min-h-[44px] px-3 py-2 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-xs font-medium text-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
