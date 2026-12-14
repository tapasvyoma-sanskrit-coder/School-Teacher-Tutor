import type {
  FeedbackCategory,
  FeedbackCreateInput,
  FeedbackStatus,
  UserRegistrationInput,
  UserType,
} from '../types/community';
import type { TranslationLang } from '../types/curriculum';

export const BLUEPRINT_LIMITS = {
  UID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  UID_MAX: 128,
  EMAIL_MAX: 254,
  FULL_NAME_MIN: 2,
  FULL_NAME_MAX: 100,
  CLASS_GRADE_MIN: 1,
  CLASS_GRADE_MAX: 40,
  SCHOOL_NAME_MAX: 120,
  CHAPTER_ID_MAX: 80,
  CHAPTER_TITLE_MAX: 160,
  SECTION_OR_PAGE_MAX: 120,
  MESSAGE_MIN: 5,
  MESSAGE_MAX: 1500,
  ADMIN_NOTE_MAX: 800,
} as const;

const VALID_USER_TYPES: UserType[] = ['student', 'teacher', 'parent'];
const VALID_LANGS: TranslationLang[] = [
  'english',
  'hindi',
  'telugu',
  'kannada',
  'bengali',
];
const VALID_CATEGORIES: FeedbackCategory[] = [
  'correction',
  'translation',
  'grammar',
  'feedback',
];
const VALID_STATUSES: FeedbackStatus[] = ['open', 'reviewed', 'resolved'];

export function sanitizeUserRegistration(
  input: UserRegistrationInput
): { data?: UserRegistrationInput; error?: string } {
  const fullName = input.fullName.trim().slice(0, BLUEPRINT_LIMITS.FULL_NAME_MAX);
  const classGrade = input.classGrade.trim().slice(0, BLUEPRINT_LIMITS.CLASS_GRADE_MAX);
  const schoolName = input.schoolName.trim().slice(0, BLUEPRINT_LIMITS.SCHOOL_NAME_MAX);

  if (fullName.length < BLUEPRINT_LIMITS.FULL_NAME_MIN) {
    return { error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!VALID_USER_TYPES.includes(input.userType)) {
    return { error: 'Please select whether you are a Student, Teacher, or Parent.' };
  }
  if (classGrade.length < BLUEPRINT_LIMITS.CLASS_GRADE_MIN) {
    return { error: 'Please select or enter your class / grade level.' };
  }
  if (!VALID_LANGS.includes(input.preferredLanguage)) {
    return { error: 'Please choose a valid preferred language.' };
  }

  return {
    data: {
      fullName,
      userType: input.userType,
      classGrade,
      schoolName,
      preferredLanguage: input.preferredLanguage,
    },
  };
}

export function sanitizeFeedbackInput(
  input: FeedbackCreateInput
): { data?: FeedbackCreateInput; error?: string } {
  const chapterId = input.chapterId.trim().slice(0, BLUEPRINT_LIMITS.CHAPTER_ID_MAX);
  const chapterTitle = input.chapterTitle
    .trim()
    .slice(0, BLUEPRINT_LIMITS.CHAPTER_TITLE_MAX);
  const sectionOrPage = input.sectionOrPage
    .trim()
    .slice(0, BLUEPRINT_LIMITS.SECTION_OR_PAGE_MAX);
  const message = input.message.trim().slice(0, BLUEPRINT_LIMITS.MESSAGE_MAX);

  if (!chapterId || !chapterTitle) {
    return { error: 'Please select a chapter or topic.' };
  }
  if (!VALID_CATEGORIES.includes(input.category)) {
    return { error: 'Please choose a valid feedback category.' };
  }
  if (message.length < BLUEPRINT_LIMITS.MESSAGE_MIN) {
    return {
      error: 'Please enter at least 5 characters describing your comment or correction.',
    };
  }

  return {
    data: {
      chapterId,
      chapterTitle,
      sectionOrPage,
      category: input.category,
      message,
    },
  };
}

export function sanitizeAdminModeration(
  status: FeedbackStatus,
  adminNote: string
): { status?: FeedbackStatus; adminNote?: string; error?: string } {
  if (!VALID_STATUSES.includes(status)) {
    return { error: 'Invalid status selected.' };
  }
  const trimmedNote = adminNote.trim().slice(0, BLUEPRINT_LIMITS.ADMIN_NOTE_MAX);
  return { status, adminNote: trimmedNote };
}
