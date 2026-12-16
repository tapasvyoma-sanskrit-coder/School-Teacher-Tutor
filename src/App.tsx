import { useEffect, useState } from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { Header, type ActiveTab } from './components/Header';
import { LibraryView } from './components/LibraryView';
import { ChapterStudyView } from './components/ChapterStudyView';
import { GlossaryAndPrakritView } from './components/GlossaryAndPrakritView';
import { ExercisesView } from './components/ExercisesView';
import { HeritageView } from './components/HeritageView';
import { FeedbackView } from './components/FeedbackView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AuthModal } from './components/AuthModal';
import { LoginGateView } from './components/LoginGateView';
import { useAuth } from './contexts/AuthContext';
import { CHAPTER_CONTENT_REGISTRY } from './data/curriculum';
import type { TranslationLang } from './types/curriculum';

const STORAGE_LANG_KEY = 'sanskrit_tutor_selected_languages_v2';
const VALID_LANGS: TranslationLang[] = [
  'english',
  'hindi',
  'telugu',
  'kannada',
  'bengali',
];

export function App() {
  const { authReady, user, profile, profileLoading, needsRegistration, openAuthModal } = useAuth();
  const [activeTab, setActiveTab] = useState<ActiveTab>('study');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    'class-9-sharada-ch11'
  );

  const [selectedLanguages, setSelectedLanguages] = useState<TranslationLang[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TranslationLang[];
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((l) => VALID_LANGS.includes(l));
          if (valid.length > 0) return valid;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return ['english'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, JSON.stringify(selectedLanguages));
    } catch {
      // Ignore storage errors
    }
  }, [selectedLanguages]);

  const hasUnlockedAccess = Boolean(user && profile && !needsRegistration);

  const handleToggleLanguage = (lang: TranslationLang) => {
    setSelectedLanguages((prev) => {
      if (prev.includes(lang)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== lang);
      }
      return [...prev, lang];
    });
  };

  const handleSetLanguages = (langs: TranslationLang[]) => {
    const valid = langs.filter((l) => VALID_LANGS.includes(l));
    setSelectedLanguages(valid.length > 0 ? valid : ['english']);
  };

  const handleSelectTab = (tab: ActiveTab) => {
    if (!hasUnlockedAccess) {
      openAuthModal(!user ? 'login' : 'register');
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: string) => {
    if (!hasUnlockedAccess) {
      openAuthModal(!user ? 'login' : 'register');
      return;
    }
    if (CHAPTER_CONTENT_REGISTRY[chapterId]) {
      setActiveChapterId(chapterId);
      setActiveTab('study');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (chapterId: string) => {
    if (!hasUnlockedAccess) {
      openAuthModal(!user ? 'login' : 'register');
      return;
    }
    if (CHAPTER_CONTENT_REGISTRY[chapterId]) {
      setActiveChapterId(chapterId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeChapter =
    CHAPTER_CONTENT_REGISTRY[activeChapterId] ??
    CHAPTER_CONTENT_REGISTRY['class-9-sharada-ch10'];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        chapter={activeChapter}
      />

      <main className="flex-1">
        {!authReady || (user && profileLoading && !profile) ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-stone-200 text-sm font-medium text-slate-600 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-700 animate-pulse" />
              <span>Verifying your learning session...</span>
            </div>
          </div>
        ) : !hasUnlockedAccess ? (
          <LoginGateView />
        ) : (
          <>
            {activeTab === 'library' && (
              <LibraryView
                activeChapterId={activeChapterId}
                onOpenChapter={handleOpenChapter}
              />
            )}
            {activeTab === 'study' && (
              <ChapterStudyView
                chapter={activeChapter}
                selectedLanguages={selectedLanguages}
                onToggleLanguage={handleToggleLanguage}
                onSetLanguages={handleSetLanguages}
                onSelectChapter={handleSelectChapter}
              />
            )}
            {activeTab === 'glossary' && (
              <GlossaryAndPrakritView
                chapter={activeChapter}
                onSelectChapter={handleSelectChapter}
              />
            )}
            {activeTab === 'exercises' && (
              <ExercisesView
                chapter={activeChapter}
                onSelectChapter={handleSelectChapter}
              />
            )}
            {activeTab === 'heritage' && (
              <HeritageView
                chapter={activeChapter}
                onSelectChapter={handleSelectChapter}
              />
            )}
            {activeTab === 'feedback' && (
              <FeedbackView
                activeChapterId={activeChapterId}
                onSelectChapter={handleSelectChapter}
              />
            )}
            {activeTab === 'admin' && <AdminDashboardView />}
          </>
        )}
      </main>

      <AuthModal onOpenAdmin={() => setActiveTab('admin')} />

      {/* Highlighted Bottom Bar */}
      <footer className="mt-14 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-slate-100 border-t-4 border-amber-500 pb-24 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-base sm:text-lg font-bold text-amber-300 tracking-tight">
                Supriya Taral - Sanskrit Teacher
              </div>
              <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                For any communication, guidance, or support related to using this
                website and its Sanskrit study resources, reach out directly:
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href="mailto:taralsurpriya680@gmail.com"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>taralsurpriya680@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/supriya-taral/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>LinkedIn: Supriya Taral</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-indigo-200/90">
            <div className="text-center sm:text-left">
              <span className="font-devanagari font-semibold text-white">
                सुप्रिया विद्या
              </span>
              <span className="mx-2 text-indigo-400" aria-hidden="true">·</span>
              <span>Sign in required to access and read study resources</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectTab('library')}
                className="min-h-[40px] md:min-h-0 px-2 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                Browse Classes &amp; Books
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('study')}
                className="min-h-[40px] md:min-h-0 px-2 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                Lesson Study
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('feedback')}
                className="min-h-[40px] md:min-h-0 px-2 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                Feedback &amp; Corrections
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
