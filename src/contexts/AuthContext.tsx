import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  FIREBASE_PROJECT_ID,
  googleProvider,
  handleFirestoreError,
  isAdminEmail,
  OperationType,
} from '../lib/firebase';
import { sanitizeUserRegistration } from '../lib/validation';
import type { UserProfile, UserRegistrationInput } from '../types/community';

export type AuthModalMode = 'login' | 'register' | 'account';

const PENDING_REG_STORAGE_KEY = 'supriya_vidya_pending_reg_v1';

function savePendingRegStorage(data: UserRegistrationInput): void {
  try {
    sessionStorage.setItem(PENDING_REG_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore sessionStorage errors
  }
}

function readPendingRegStorage(): UserRegistrationInput | null {
  try {
    const raw = sessionStorage.getItem(PENDING_REG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserRegistrationInput;
    const check = sanitizeUserRegistration(parsed);
    return check.data ?? null;
  } catch {
    return null;
  }
}

function clearPendingRegStorage(): void {
  try {
    sessionStorage.removeItem(PENDING_REG_STORAGE_KEY);
  } catch {
    // Ignore sessionStorage errors
  }
}

function formatAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';
  const message =
    err instanceof Error ? err.message : 'Unable to sign in with Google.';
  const hostname =
    typeof window !== 'undefined' ? window.location.hostname : 'this domain';

  if (
    code === 'auth/unauthorized-domain' ||
    message.includes('unauthorized-domain')
  ) {
    return `Sign-in is not yet authorized for "${hostname}". Add "${hostname}" under Firebase Console (${FIREBASE_PROJECT_ID}) → Authentication → Settings → Authorized domains.`;
  }
  if (
    code === 'auth/popup-closed-by-user' ||
    message.includes('popup-closed-by-user')
  ) {
    return 'Sign-in window was closed before completing login.';
  }
  if (
    code === 'auth/popup-blocked' ||
    message.includes('popup-blocked') ||
    code === 'auth/cancelled-popup-request' ||
    message.includes('cancelled-popup-request')
  ) {
    return 'Your browser blocked or cancelled the sign-in popup. Please allow popups for this site or use the Redirect Sign-In option below.';
  }
  if (
    code === 'auth/operation-not-supported-in-this-environment' ||
    message.includes('operation-not-supported-in-this-environment')
  ) {
    return 'Popup sign-in is not supported in this browser environment. Please use the Redirect Sign-In option below.';
  }
  if (
    code === 'auth/network-request-failed' ||
    message.includes('network-request-failed')
  ) {
    return 'Network error while connecting to Google Sign-In. Please check your connection and try again.';
  }
  if (message.includes('requests-from-referer')) {
    return `API key referrer restriction blocked "${hostname}". Allow "${hostname}" in Google Cloud Console API credentials.`;
  }
  return message;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfile | null;
  profileLoading: boolean;
  isAdmin: boolean;
  needsRegistration: boolean;
  canUseRedirect: boolean;
  authModalOpen: boolean;
  authModalMode: AuthModalMode;
  authError: string | null;
  openAuthModal: (mode?: AuthModalMode) => void;
  closeAuthModal: () => void;
  clearAuthError: () => void;
  signInWithGoogle: (
    pendingRegistration?: UserRegistrationInput
  ) => Promise<boolean>;
  signInWithGoogleRedirect: (
    pendingRegistration?: UserRegistrationInput
  ) => Promise<void>;
  saveProfile: (input: UserRegistrationInput) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [needsRegistration, setNeedsRegistration] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const [authError, setAuthError] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const recordedLoginUidRef = useRef<string | null>(null);
  const pendingRegRef = useRef<UserRegistrationInput | null>(null);
  const signInInitiatedRef = useRef<boolean>(false);

  const canUseRedirect =
    typeof window !== 'undefined' &&
    (() => {
      try {
        return window.self === window.top;
      } catch {
        return false;
      }
    })();

  const createProfileDoc = useCallback(
    async (fbUser: User, rawInput: UserRegistrationInput): Promise<UserProfile | null> => {
      const validated = sanitizeUserRegistration(rawInput);
      if (validated.error || !validated.data) {
        setAuthError(validated.error ?? 'Invalid registration details.');
        return null;
      }
      if (!fbUser.email || !fbUser.emailVerified) {
        setAuthError('A verified Google email address is required to register.');
        return null;
      }

      const path = `users/${fbUser.uid}`;
      try {
        await setDoc(doc(db, 'users', fbUser.uid), {
          uid: fbUser.uid,
          email: fbUser.email,
          fullName: validated.data.fullName,
          userType: validated.data.userType,
          classGrade: validated.data.classGrade,
          schoolName: validated.data.schoolName,
          preferredLanguage: validated.data.preferredLanguage,
          role: 'user',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
        });
        const snap = await getDoc(doc(db, 'users', fbUser.uid));
        if (snap.exists()) {
          const saved = snap.data() as UserProfile;
          setProfile(saved);
          setNeedsRegistration(false);
          clearPendingRegStorage();
          recordedLoginUidRef.current = fbUser.uid;
          return saved;
        }
        return null;
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.CREATE, path);
        } catch (wrapped) {
          setFatalError(wrapped as Error);
        }
        return null;
      }
    },
    []
  );

  const loadUserProfile = useCallback(
    async (fbUser: User) => {
      setProfileLoading(true);
      const path = `users/${fbUser.uid}`;
      try {
        const snap = await getDoc(doc(db, 'users', fbUser.uid));
        if (snap.exists()) {
          const loaded = snap.data() as UserProfile;
          setProfile(loaded);
          setNeedsRegistration(false);
          pendingRegRef.current = null;
          clearPendingRegStorage();

          if (recordedLoginUidRef.current !== fbUser.uid) {
            recordedLoginUidRef.current = fbUser.uid;
            try {
              await updateDoc(doc(db, 'users', fbUser.uid), {
                lastLoginAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            } catch (updateErr) {
              try {
                handleFirestoreError(updateErr, OperationType.UPDATE, path);
              } catch (wrapped) {
                setFatalError(wrapped as Error);
              }
            }
          }
          if (signInInitiatedRef.current) {
            signInInitiatedRef.current = false;
            setAuthModalOpen(false);
          }
        } else {
          const pendingReg = pendingRegRef.current ?? readPendingRegStorage();
          if (pendingReg) {
            pendingRegRef.current = null;
            clearPendingRegStorage();
            const created = await createProfileDoc(fbUser, pendingReg);
            if (created && signInInitiatedRef.current) {
              signInInitiatedRef.current = false;
              setAuthModalOpen(false);
            }
          } else {
            signInInitiatedRef.current = false;
            setProfile(null);
            setNeedsRegistration(true);
            setAuthModalMode('register');
            setAuthModalOpen(true);
          }
        }
      } catch (err) {
        signInInitiatedRef.current = false;
        try {
          handleFirestoreError(err, OperationType.GET, path);
        } catch (wrapped) {
          setFatalError(wrapped as Error);
        }
      } finally {
        setProfileLoading(false);
      }
    },
    [createProfileDoc]
  );

  useEffect(() => {
    if (canUseRedirect) {
      void getRedirectResult(auth).catch((err) => {
        clearPendingRegStorage();
        setAuthError(formatAuthError(err));
        setAuthModalMode('login');
        setAuthModalOpen(true);
      });
    }

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser);
      setAuthReady(true);
      if (fbUser) {
        void loadUserProfile(fbUser);
      } else {
        setProfile(null);
        setNeedsRegistration(false);
        setProfileLoading(false);
        recordedLoginUidRef.current = null;
      }
    });
    return unsubscribe;
  }, [canUseRedirect, loadUserProfile]);

  const openAuthModal = useCallback((mode?: AuthModalMode) => {
    setAuthError(null);
    if (mode) {
      setAuthModalMode(mode);
    } else if (auth.currentUser) {
      setAuthModalMode('account');
    } else {
      setAuthModalMode('login');
    }
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setAuthError(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signInWithGoogle = useCallback(
    async (pendingRegistration?: UserRegistrationInput): Promise<boolean> => {
      setAuthError(null);
      if (pendingRegistration) {
        const check = sanitizeUserRegistration(pendingRegistration);
        if (check.error || !check.data) {
          setAuthError(check.error ?? 'Please fill in your registration details.');
          return false;
        }
        pendingRegRef.current = check.data;
        savePendingRegStorage(check.data);
      } else {
        pendingRegRef.current = null;
        clearPendingRegStorage();
      }

      signInInitiatedRef.current = true;
      try {
        const result = await signInWithPopup(auth, googleProvider);
        return Boolean(result.user);
      } catch (err) {
        signInInitiatedRef.current = false;
        pendingRegRef.current = null;
        clearPendingRegStorage();
        setAuthError(formatAuthError(err));
        return false;
      }
    },
    []
  );

  const signInWithGoogleRedirect = useCallback(
    async (pendingRegistration?: UserRegistrationInput): Promise<void> => {
      setAuthError(null);
      if (!canUseRedirect) {
        setAuthError(
          'Redirect sign-in is only available outside embedded preview frames. Please use the standard Google Sign-In popup.'
        );
        return;
      }
      if (pendingRegistration) {
        const check = sanitizeUserRegistration(pendingRegistration);
        if (check.error || !check.data) {
          setAuthError(check.error ?? 'Please fill in your registration details.');
          return;
        }
        pendingRegRef.current = check.data;
        savePendingRegStorage(check.data);
      } else {
        pendingRegRef.current = null;
        clearPendingRegStorage();
      }

      try {
        await signInWithRedirect(auth, googleProvider);
      } catch (err) {
        pendingRegRef.current = null;
        clearPendingRegStorage();
        setAuthError(formatAuthError(err));
      }
    },
    [canUseRedirect]
  );

  const saveProfile = useCallback(
    async (input: UserRegistrationInput): Promise<boolean> => {
      setAuthError(null);
      if (!user) {
        setAuthError('Please sign in first.');
        return false;
      }
      const validated = sanitizeUserRegistration(input);
      if (validated.error || !validated.data) {
        setAuthError(validated.error ?? 'Please check your profile details.');
        return false;
      }

      const path = `users/${user.uid}`;
      if (profile) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            fullName: validated.data.fullName,
            userType: validated.data.userType,
            classGrade: validated.data.classGrade,
            schoolName: validated.data.schoolName,
            preferredLanguage: validated.data.preferredLanguage,
            updatedAt: serverTimestamp(),
          });
          const snap = await getDoc(doc(db, 'users', user.uid));
          if (snap.exists()) {
            setProfile(snap.data() as UserProfile);
          }
          setNeedsRegistration(false);
          return true;
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.UPDATE, path);
          } catch (wrapped) {
            setFatalError(wrapped as Error);
          }
          return false;
        }
      } else {
        const created = await createProfileDoc(user, validated.data);
        if (created) {
          setAuthModalOpen(false);
          return true;
        }
        return false;
      }
    },
    [createProfileDoc, profile, user]
  );

  const logout = useCallback(async () => {
    setAuthError(null);
    clearPendingRegStorage();
    await signOut(auth);
    setProfile(null);
    setNeedsRegistration(false);
    setAuthModalOpen(false);
  }, []);

  if (fatalError) {
    throw fatalError;
  }

  const isAdmin = Boolean(user?.emailVerified && isAdminEmail(user.email));

  return (
    <AuthContext.Provider
      value={{
        authReady,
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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return ctx;
}
