import { useEffect, useState } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { LibraryView } from './components/LibraryView';
import { ChapterStudyView } from './components/ChapterStudyView';
import { GlossaryAndPrakritView } from './components/GlossaryAndPrakritView';
import { ExercisesView } from './components/ExercisesView';
import { HeritageView } from './components/HeritageView';
import { FeedbackView } from './components/FeedbackView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AuthModal } from './components/AuthModal';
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

  const handleToggleLanguage = (lang: TranslationLang) => {
    setSelectedLanguages((prev) => {
      if (prev.includes(lang)) {
        if (prev.length === 1) return prev; // Keep at least one translation language active
        return prev.filter((item) => item !== lang);
      }
      return [...prev, lang];
    });
  };

  const handleSetLanguages = (langs: TranslationLang[]) => {
    const valid = langs.filter((l) => VALID_LANGS.includes(l));
    setSelectedLanguages(valid.length > 0 ? valid : ['english']);
  };

  const handleOpenChapter = (chapterId: string) => {
    if (CHAPTER_CONTENT_REGISTRY[chapterId]) {
      setActiveChapterId(chapterId);
      setActiveTab('study');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (chapterId: string) => {
    if (CHAPTER_CONTENT_REGISTRY[chapterId]) {
      setActiveChapterId(chapterId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeChapter =
    CHAPTER_CONTENT_REGISTRY[activeChapterId] ??
    CHAPTER_CONTENT_REGISTRY['class-9-sharada-ch10'];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        chapter={activeChapter}
      />

      <main className="flex-1">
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
      </main>

      <AuthModal onOpenAdmin={() => setActiveTab('admin')} />

      <footer className="bg-white border-t border-slate-200 mt-12 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="text-center sm:text-left font-medium text-slate-700">
            Supriya Taral - Sanskrit Teacher
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className="min-h-[40px] md:min-h-0 px-2 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Browse Classes & Books
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('study')}
              className="min-h-[40px] md:min-h-0 px-2 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Lesson Study
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('feedback')}
              className="min-h-[40px] md:min-h-0 px-2 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Feedback & Corrections
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
