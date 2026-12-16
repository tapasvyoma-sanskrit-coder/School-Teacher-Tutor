import React, { useEffect, useId, useState } from 'react';
import {
  CheckCircle2,
  LogIn,
  LogOut,
  ShieldCheck,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BLUEPRINT_LIMITS } from '../lib/validation';
import type { UserRegistrationInput, UserType } from '../types/community';
import type { TranslationLang } from '../types/curriculum';

interface AuthModalProps {
  onOpenAdmin?: () => void;
}

const CLASS_GRADE_OPTIONS = [
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Teacher / Educator',
  'Parent / Guardian',
  'Sanskrit Learner',
];

function formatTimestamp(ts: { toDate?: () => Date } | null | undefined): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

export const AuthModal: React.FC<AuthModalProps> = ({ onOpenAdmin }) => {
  const {
    user,
    profile,
    profileLoading,
    isAdmin,
    needsRegistration,
    canUseRedirect,
    authModalOpen,
    authModalMode,
    authError,
    openAuthModal,
    closeAuthModal,
    clearAuthError,
    signInWithGoogle,
    signInWithGoogleRedirect,
    saveProfile,
    logout,
  } = useAuth();

  const titleId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const [fullName, setFullName] = useState('');
  const [userType, setUserType] = useState<UserType>('student');
  const [classGrade, setClassGrade] = useState('Class 9');
  const [schoolName, setSchoolName] = useState('');
  const [preferredLanguage, setPreferredLanguage] =
    useState<TranslationLang>('english');

  useEffect(() => {
    if (!authModalOpen) return;
    setSavedNotice(false);

    if (profile) {
      setFullName(profile.fullName);
      setUserType(profile.userType);
      setClassGrade(profile.classGrade);
      setSchoolName(profile.schoolName);
      setPreferredLanguage(profile.preferredLanguage);
    } else if (user) {
      setFullName(user.displayName ?? '');
      setUserType(isAdmin ? 'teacher' : 'student');
      setClassGrade(isAdmin ? 'Teacher / Educator' : 'Class 9');
      setSchoolName('');
      setPreferredLanguage('english');
    } else {
      setFullName('');
      setUserType('student');
      setClassGrade('Class 9');
      setSchoolName('');
      setPreferredLanguage('english');
    }
  }, [authModalOpen, authModalMode, isAdmin, profile, user]);

  useEffect(() => {
    if (!authModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [authModalOpen, closeAuthModal]);

  if (!authModalOpen) return null;

  const currentFormValues: UserRegistrationInput = {
    fullName,
    userType,
    classGrade,
    schoolName,
    preferredLanguage,
  };

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLoginRedirect = async () => {
    setSubmitting(true);
    try {
      await signInWithGoogleRedirect();
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await signInWithGoogle(currentFormValues);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleRegisterRedirect = async () => {
    setSubmitting(true);
    try {
      await signInWithGoogleRedirect(currentFormValues);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSavedNotice(false);
    try {
      const ok = await saveProfile(currentFormValues);
      if (ok && profile) {
        setSavedNotice(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setSubmitting(true);
    try {
      await logout();
    } finally {
      setSubmitting(false);
    }
  };

  const isSignedOut = !user;
  const isNewRegAfterGoogle = Boolean(user && (!profile || needsRegistration));
  const isRegisteredAccount = Boolean(user && profile && !needsRegistration);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-xl"
      >
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <h2
              id={titleId}
              className="text-base sm:text-lg font-bold text-slate-900"
            >
              {isSignedOut &&
                (authModalMode === 'register'
                  ? 'Student & Teacher Registration'
                  : 'Sign In to सुप्रिया विद्या')}
              {isNewRegAfterGoogle && 'Complete Your Registration'}
              {isRegisteredAccount && 'My Account & Profile'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isSignedOut &&
                'Login and registration are required to read chapters, view PDFs, and track feedback.'}
              {isNewRegAfterGoogle &&
                'Save your details once to unlock all chapters and record your student or teacher profile.'}
              {isRegisteredAccount &&
                'Manage your saved school details and translation preference.'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close account modal"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {authError && (
            <div
              role="alert"
              className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800"
            >
              {authError}
            </div>
          )}

          {savedNotice && (
            <div
              role="status"
              className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Your profile has been updated.</span>
            </div>
          )}

          {isSignedOut && (
            <>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    clearAuthError();
                    openAuthModal('login');
                  }}
                  className={`min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    authModalMode !== 'register'
                      ? 'bg-white text-indigo-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearAuthError();
                    openAuthModal('register');
                  }}
                  className={`min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    authModalMode === 'register'
                      ? 'bg-white text-indigo-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  New Registration
                </button>
              </div>

              {authModalMode !== 'register' ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                    <p className="font-semibold text-slate-800">
                      Returning Students, Teachers & Admin
                    </p>
                    <p>
                      Sign in with your Google account to read all Sanskrit lessons,
                      textbook PDFs, and exercises. First-time users will complete a
                      quick one-time registration right after sign-in.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleGoogleLogin}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    {submitting ? 'Opening Google Sign-In...' : 'Continue with Google'}
                  </button>
                  {canUseRedirect && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleGoogleLoginRedirect()}
                      className="w-full min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Popup blocked? Sign in with Redirect instead
                    </button>
                  )}
                </div>
              ) : (
                <form onSubmit={handleGoogleRegister} className="space-y-4">
                  <RegistrationFormFields
                    fullName={fullName}
                    setFullName={setFullName}
                    userType={userType}
                    setUserType={setUserType}
                    classGrade={classGrade}
                    setClassGrade={setClassGrade}
                    schoolName={schoolName}
                    setSchoolName={setSchoolName}
                    preferredLanguage={preferredLanguage}
                    setPreferredLanguage={setPreferredLanguage}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    {submitting
                      ? 'Completing Registration...'
                      : 'Register & Continue with Google'}
                  </button>
                  {canUseRedirect && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleGoogleRegisterRedirect()}
                      className="w-full min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Popup blocked? Register via Redirect instead
                    </button>
                  )}
                </form>
              )}
            </>
          )}

          {isNewRegAfterGoogle && (
            <div className="space-y-4">
              {profileLoading ? (
                <div className="py-8 text-center text-sm text-slate-500">
                  Checking your registration record...
                </div>
              ) : (
                <>
                  <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-xs text-indigo-950 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold">Signed in as:</span>{' '}
                      <span>{user?.email}</span>
                    </div>
                    {isAdmin && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-900 text-white font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Admin Account
                      </span>
                    )}
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <RegistrationFormFields
                      fullName={fullName}
                      setFullName={setFullName}
                      userType={userType}
                      setUserType={setUserType}
                      classGrade={classGrade}
                      setClassGrade={setClassGrade}
                      schoolName={schoolName}
                      setSchoolName={setSchoolName}
                      preferredLanguage={preferredLanguage}
                      setPreferredLanguage={setPreferredLanguage}
                    />
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <UserCheck className="w-4 h-4" />
                        {submitting ? 'Saving...' : 'Complete Registration'}
                      </button>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={handleLogout}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Switch Account
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          )}

          {isRegisteredAccount && profile && (
            <div className="space-y-5">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {profile.fullName}
                    </div>
                    <div className="text-xs text-slate-600">{profile.email}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 capitalize">
                      {profile.userType}
                    </span>
                    {isAdmin && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-900 text-white text-[11px] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Admin
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-[11px] text-slate-500 flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-slate-200/80">
                  <span>Registered: {formatTimestamp(profile.createdAt)}</span>
                  <span>Last Login: {formatTimestamp(profile.lastLoginAt)}</span>
                </div>
              </div>

              {isAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    closeAuthModal();
                    onOpenAdmin();
                  }}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-950 text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-800" />
                  Open Admin Dashboard (Users & Corrections)
                </button>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <RegistrationFormFields
                  fullName={fullName}
                  setFullName={setFullName}
                  userType={userType}
                  setUserType={setUserType}
                  classGrade={classGrade}
                  setClassGrade={setClassGrade}
                  schoolName={schoolName}
                  setSchoolName={setSchoolName}
                  preferredLanguage={preferredLanguage}
                  setPreferredLanguage={setPreferredLanguage}
                />
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {submitting ? 'Saving Changes...' : 'Save Profile Changes'}
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleLogout}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface RegistrationFormFieldsProps {
  fullName: string;
  setFullName: (value: string) => void;
  userType: UserType;
  setUserType: (value: UserType) => void;
  classGrade: string;
  setClassGrade: (value: string) => void;
  schoolName: string;
  setSchoolName: (value: string) => void;
  preferredLanguage: TranslationLang;
  setPreferredLanguage: (value: TranslationLang) => void;
}

const RegistrationFormFields: React.FC<RegistrationFormFieldsProps> = ({
  fullName,
  setFullName,
  userType,
  setUserType,
  classGrade,
  setClassGrade,
  schoolName,
  setSchoolName,
  preferredLanguage,
  setPreferredLanguage,
}) => {
  const nameId = useId();
  const typeId = useId();
  const gradeId = useId();
  const schoolId = useId();
  const langId = useId();

  return (
    <div className="space-y-3.5">
      <div>
        <label
          htmlFor={nameId}
          className="block text-xs font-semibold text-slate-700 mb-1"
        >
          Full Name <span className="text-rose-600">*</span>
        </label>
        <input
          id={nameId}
          type="text"
          required
          minLength={BLUEPRINT_LIMITS.FULL_NAME_MIN}
          maxLength={BLUEPRINT_LIMITS.FULL_NAME_MAX}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g., Aarav Sharma / Supriya Taral"
          className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={typeId}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Role <span className="text-rose-600">*</span>
          </label>
          <select
            id={typeId}
            value={userType}
            onChange={(e) => setUserType(e.target.value as UserType)}
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="parent">Parent</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={gradeId}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Class / Level <span className="text-rose-600">*</span>
          </label>
          <select
            id={gradeId}
            value={classGrade}
            onChange={(e) => setClassGrade(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
          >
            {CLASS_GRADE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={schoolId}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            School / Institution
          </label>
          <input
            id={schoolId}
            type="text"
            maxLength={BLUEPRINT_LIMITS.SCHOOL_NAME_MAX}
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            placeholder="Optional school name"
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <div>
          <label
            htmlFor={langId}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Preferred Translation
          </label>
          <select
            id={langId}
            value={preferredLanguage}
            onChange={(e) =>
              setPreferredLanguage(e.target.value as TranslationLang)
            }
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
          >
            <option value="english">English (Default)</option>
            <option value="hindi">Hindi (हिन्दी)</option>
            <option value="telugu">Telugu (తెలుగు)</option>
            <option value="kannada">Kannada (ಕನ್ನಡ)</option>
            <option value="bengali">Bengali (বাংলা)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
