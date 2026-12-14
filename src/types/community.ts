import type { Timestamp } from 'firebase/firestore';
import type { TranslationLang } from './curriculum';

export type UserType = 'student' | 'teacher' | 'parent';

export type FeedbackCategory = 'correction' | 'translation' | 'grammar' | 'feedback';

export type FeedbackStatus = 'open' | 'reviewed' | 'resolved';

export interface UserProfile {
  uid: string;
  email: string;
  fullName: string;
  userType: UserType;
  classGrade: string;
  schoolName: string;
  preferredLanguage: TranslationLang;
  role: 'user';
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  lastLoginAt: Timestamp | null;
}

export interface UserRegistrationInput {
  fullName: string;
  userType: UserType;
  classGrade: string;
  schoolName: string;
  preferredLanguage: TranslationLang;
}

export interface FeedbackEntry {
  id: string;
  authorUid: string;
  authorName: string;
  authorEmail: string;
  chapterId: string;
  chapterTitle: string;
  sectionOrPage: string;
  category: FeedbackCategory;
  message: string;
  status: FeedbackStatus;
  adminNote: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface FeedbackCreateInput {
  chapterId: string;
  chapterTitle: string;
  sectionOrPage: string;
  category: FeedbackCategory;
  message: string;
}
