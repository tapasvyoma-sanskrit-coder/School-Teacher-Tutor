import React, { useCallback, useEffect, useId, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Edit3,
  LogIn,
  MessageSquarePlus,
  RefreshCw,
  Send,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { CHAPTER_CONTENT_REGISTRY } from '../data/curriculum';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { BLUEPRINT_LIMITS, sanitizeFeedbackInput } from '../lib/validation';
import type {
  FeedbackCategory,
  FeedbackEntry,
  FeedbackStatus,
} from '../types/community';
import { ChapterDropdown } from './ChapterDropdown';

interface FeedbackViewProps {
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  correction: 'Text / Typo Correction',
  translation: 'Translation Suggestion (EN / HI / TE / KN / BN)',
  grammar: 'Sandhi / Samasa / Vibhakti Note',
  feedback: 'General Comment or Request',
};

const STATUS_BADGE: Record<
  FeedbackStatus,
  { label: string; className: string }
> = {
  open: {
    label: 'Open',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  reviewed: {
    label: 'Reviewed',
    className: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  resolved: {
    label: 'Resolved',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
};

function formatDate(ts: { toDate?: () => Date } | null | undefined): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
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

export const FeedbackView: React.FC<FeedbackViewProps> = ({
  activeChapterId,
  onSelectChapter,
}) => {
  const {
    authReady,
    user,
    profile,
    needsRegistration,
    openAuthModal,
  } = useAuth();

  const chapterSelectId = useId();
  const categorySelectId = useId();
  const sectionInputId = useId();
  const messageInputId = useId();

  const chapterOptions = useMemo(() => {
    const chapters = Object.values(CHAPTER_CONTENT_REGISTRY)
      .sort((a, b) => {
        const classA = a.classLabel ?? 'Class 9';
        const classB = b.classLabel ?? 'Class 9';
        if (classA !== classB) return classA.localeCompare(classB, undefined, { numeric: true });
        return a.chapterNumber - b.chapterNumber;
      })
      .map((ch) => ({
        id: ch.id,
        title: `${ch.classLabel ?? 'Class 9'} (${ch.bookTitleSanskrit ?? 'शारदा'}) · ${ch.sanskritNumber} (Ch. ${ch.chapterNumber}) — ${ch.titleSanskrit}`,
      }));
    return [
      ...chapters,
      { id: 'general', title: 'General / Entire Website' },
    ];
  }, []);

  const [formChapterId, setFormChapterId] = useState(activeChapterId);
  const [category, setCategory] = useState<FeedbackCategory>('correction');
  const [sectionOrPage, setSectionOrPage] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const [myItems, setMyItems] = useState<FeedbackEntry[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMessage, setEditMessage] = useState('');
  const [editSection, setEditSection] = useState('');
  const [editCategory, setEditCategory] =
    useState<FeedbackCategory>('correction');
  const [editSaving, setEditSaving] = useState(false);

  const [fatalError, setFatalError] = useState<Error | null>(null);

  useEffect(() => {
    setFormChapterId(activeChapterId);
  }, [activeChapterId]);

  const loadMyFeedback = useCallback(async () => {
    if (!authReady || !user) {
      setMyItems([]);
      return;
    }
    setLoadingItems(true);
    try {
      const q = query(
        collection(db, 'feedback'),
        where('authorUid', '==', user.uid),
        limit(50)
      );
      const snapshot = await getDocs(q);
      const loaded: FeedbackEntry[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<FeedbackEntry, 'id'>),
      }));
      loaded.sort((a, b) => {
        const ta = a.createdAt?.toMillis?.() ?? 0;
        const tb = b.createdAt?.toMillis?.() ?? 0;
        return tb - ta;
      });
      setMyItems(loaded);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'feedback');
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    } finally {
      setLoadingItems(false);
    }
  }, [authReady, user]);

  useEffect(() => {
    void loadMyFeedback();
  }, [loadMyFeedback]);

  if (fatalError) {
    throw fatalError;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!user || !profile) {
      openAuthModal(user ? 'register' : 'login');
      return;
    }
    if (!user.email) {
      setSubmitError('A verified account email is required to submit feedback.');
      return;
    }

    const selectedChapter =
      chapterOptions.find((opt) => opt.id === formChapterId) ??
      chapterOptions[0];

    const validated = sanitizeFeedbackInput({
      chapterId: selectedChapter.id,
      chapterTitle: selectedChapter.title,
      sectionOrPage,
      category,
      message,
    });

    if (validated.error || !validated.data) {
      setSubmitError(validated.error ?? 'Please review your submission.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'feedback'), {
        authorUid: user.uid,
        authorName: profile.fullName.slice(0, BLUEPRINT_LIMITS.FULL_NAME_MAX),
        authorEmail: user.email,
        chapterId: validated.data.chapterId,
        chapterTitle: validated.data.chapterTitle,
        sectionOrPage: validated.data.sectionOrPage,
        category: validated.data.category,
        message: validated.data.message,
        status: 'open',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSectionOrPage('');
      setMessage('');
      setSubmitSuccess(
        'Dhanyavadah! Your comment or correction has been recorded for teacher review.'
      );
      await loadMyFeedback();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'feedback');
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (item: FeedbackEntry) => {
    setEditingId(item.id);
    setEditCategory(item.category);
    setEditSection(item.sectionOrPage);
    setEditMessage(item.message);
    setConfirmDeleteId(null);
  };

  const handleSaveEdit = async (item: FeedbackEntry) => {
    setSubmitError(null);
    const validated = sanitizeFeedbackInput({
      chapterId: item.chapterId,
      chapterTitle: item.chapterTitle,
      sectionOrPage: editSection,
      category: editCategory,
      message: editMessage,
    });
    if (validated.error || !validated.data) {
      setSubmitError(validated.error ?? 'Please enter at least 5 characters.');
      return;
    }

    setEditSaving(true);
    const path = `feedback/${item.id}`;
    try {
      await updateDoc(doc(db, 'feedback', item.id), {
        chapterId: validated.data.chapterId,
        chapterTitle: validated.data.chapterTitle,
        sectionOrPage: validated.data.sectionOrPage,
        category: validated.data.category,
        message: validated.data.message,
        updatedAt: serverTimestamp(),
      });
      setEditingId(null);
      await loadMyFeedback();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    } finally {
      setEditSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const path = `feedback/${id}`;
    try {
      await deleteDoc(doc(db, 'feedback', id));
      setConfirmDeleteId(null);
      setMyItems((prev) => prev.filter((entry) => entry.id !== id));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        setFatalError(wrapped as Error);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-800">
              Teacher & Student Collaboration
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Comments & Textbook Corrections
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              Spot a typo in Devanagari text, a Sandhi/Samasa nuance, or an
              English/Hindi/Telugu/Kannada/Bengali translation improvement?
              Submit it below so Supriya Taral can review and update the lesson.
            </p>
          </div>
          <ChapterDropdown
            activeChapterId={activeChapterId}
            onSelectChapter={onSelectChapter}
          />
        </div>
      </div>

      {!authReady ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          Checking account status...
        </div>
      ) : !user ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-indigo-50 text-indigo-900 flex items-center justify-center">
            <MessageSquarePlus className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Sign In or Register to Submit Feedback
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Registered students, teachers, and parents can submit chapter
              corrections and track teacher replies right here.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('register')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              New Registration
            </button>
          </div>
        </div>
      ) : needsRegistration || !profile ? (
        <div className="bg-white rounded-2xl border border-amber-200 p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Complete Your Registration First
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            You are signed in as <span className="font-semibold">{user.email}</span>.
            Please save your name, role, and class/school details before posting
            corrections.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('register')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Complete Registration
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Submission Form */}
          <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Submit a Comment or Correction
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Posting as{' '}
                  <span className="font-semibold text-slate-700">
                    {profile.fullName}
                  </span>{' '}
                  ({profile.classGrade})
                </p>
              </div>
            </div>

            {submitError && (
              <div
                role="alert"
                className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800"
              >
                {submitError}
              </div>
            )}

            {submitSuccess && (
              <div
                role="status"
                className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{submitSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor={chapterSelectId}
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Chapter / Topic
                </label>
                <select
                  id={chapterSelectId}
                  value={formChapterId}
                  onChange={(e) => setFormChapterId(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-900 font-devanagari focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                >
                  {chapterOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={categorySelectId}
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Category
                </label>
                <select
                  id={categorySelectId}
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as FeedbackCategory)
                  }
                  className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
                >
                  {(Object.keys(CATEGORY_LABELS) as FeedbackCategory[]).map(
                    (key) => (
                      <option key={key} value={key}>
                        {CATEGORY_LABELS[key]}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor={sectionInputId}
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Page, Sentence, or Exercise Reference
                </label>
                <input
                  id={sectionInputId}
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.SECTION_OR_PAGE_MAX}
                  value={sectionOrPage}
                  onChange={(e) => setSectionOrPage(e.target.value)}
                  placeholder="e.g., Page 148, Sentence 12, or Q3 (ख)"
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor={messageInputId}
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Correction / Comment Details{' '}
                    <span className="text-rose-600">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {message.length}/{BLUEPRINT_LIMITS.MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  id={messageInputId}
                  required
                  rows={5}
                  minLength={BLUEPRINT_LIMITS.MESSAGE_MIN}
                  maxLength={BLUEPRINT_LIMITS.MESSAGE_MAX}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the word, sandhi split, translation improvement, or question clearly..."
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          </section>

          {/* My Submitted History */}
          <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  My Submissions ({myItems.length})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Track status updates and replies from the teacher/admin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadMyFeedback()}
                disabled={loadingItems}
                className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingItems ? 'animate-spin' : ''}`}
                />
                Refresh
              </button>
            </div>

            {loadingItems && myItems.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                Loading your submitted comments...
              </div>
            ) : myItems.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200 px-4">
                You have not submitted any comments or corrections yet.
              </div>
            ) : (
              <div className="space-y-3">
                {myItems.map((item) => {
                  const statusMeta = STATUS_BADGE[item.status];
                  const isEditing = editingId === item.id;
                  const isConfirmingDelete = confirmDeleteId === item.id;

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="text-xs font-semibold text-indigo-900 font-devanagari">
                            {item.chapterTitle}
                          </div>
                          <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span>{CATEGORY_LABELS[item.category]}</span>
                            {item.sectionOrPage && (
                              <>
                                <span>•</span>
                                <span className="font-medium text-slate-700">
                                  {item.sectionOrPage}
                                </span>
                              </>
                            )}
                            <span>•</span>
                            <span>{formatDate(item.createdAt)}</span>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold shrink-0 ${statusMeta.className}`}
                        >
                          {statusMeta.label}
                        </span>
                      </div>

                      {isEditing ? (
                        <div className="space-y-2.5 pt-1">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <select
                              value={editCategory}
                              onChange={(e) =>
                                setEditCategory(
                                  e.target.value as FeedbackCategory
                                )
                              }
                              aria-label="Edit category"
                              className="min-h-[44px] px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                            >
                              {(
                                Object.keys(
                                  CATEGORY_LABELS
                                ) as FeedbackCategory[]
                              ).map((key) => (
                                <option key={key} value={key}>
                                  {CATEGORY_LABELS[key]}
                                </option>
                              ))}
                            </select>
                            <input
                              type="text"
                              value={editSection}
                              maxLength={BLUEPRINT_LIMITS.SECTION_OR_PAGE_MAX}
                              onChange={(e) => setEditSection(e.target.value)}
                              placeholder="Page or section reference"
                              aria-label="Edit section or page reference"
                              className="min-h-[44px] px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                            />
                          </div>
                          <textarea
                            rows={3}
                            value={editMessage}
                            maxLength={BLUEPRINT_LIMITS.MESSAGE_MAX}
                            onChange={(e) => setEditMessage(e.target.value)}
                            aria-label="Edit feedback message"
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                          />
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={editSaving}
                              onClick={() => void handleSaveEdit(item)}
                              className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-indigo-900 text-white text-xs font-semibold hover:bg-indigo-800 cursor-pointer"
                            >
                              {editSaving ? 'Saving...' : 'Save Changes'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="min-h-[44px] px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed font-devanagari">
                          {item.message}
                        </p>
                      )}

                      {item.adminNote && (
                        <div className="rounded-lg bg-indigo-50/80 border border-indigo-200 px-3 py-2 text-xs text-indigo-950">
                          <span className="font-semibold">Teacher / Admin Reply: </span>
                          <span className="whitespace-pre-wrap">
                            {item.adminNote}
                          </span>
                        </div>
                      )}

                      {item.status === 'open' && !isEditing && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(item)}
                            className="min-h-[40px] px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => void handleDelete(item.id)}
                                className="min-h-[40px] px-3 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold cursor-pointer"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[40px] px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="min-h-[40px] px-2.5 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-xs font-medium text-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
