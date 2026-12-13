import { useEffect, useState } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { LibraryView } from './components/LibraryView';
import { ChapterStudyView } from './components/ChapterStudyView';
import { GlossaryAndPrakritView } from './components/GlossaryAndPrakritView';
import { ExercisesView } from './components/ExercisesView';
import { HeritageView } from './components/HeritageView';
import { CHAPTER_CONTENT_REGISTRY } from './data/curriculum';
import type { TranslationLang } from './types/curriculum';

const STORAGE_LANG_KEY = 'sanskrit_tutor_selected_languages';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('study');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    'class-9-sharada-ch10'
  );

  const [selectedLanguages, setSelectedLanguages] = useState<TranslationLang[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TranslationLang[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return ['english', 'kannada', 'bengali'];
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

  const handleOpenChapter = (chapterId: string) => {
    if (CHAPTER_CONTENT_REGISTRY[chapterId]) {
      setActiveChapterId(chapterId);
      setActiveTab('study');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeChapter =
    CHAPTER_CONTENT_REGISTRY[activeChapterId] ??
    CHAPTER_CONTENT_REGISTRY['class-9-sharada-ch10'];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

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
          />
        )}
        {activeTab === 'glossary' && (
          <GlossaryAndPrakritView chapter={activeChapter} />
        )}
        {activeTab === 'exercises' && <ExercisesView chapter={activeChapter} />}
        {activeTab === 'heritage' && <HeritageView chapter={activeChapter} />}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            शारदा संस्कृत-विद्या · Class 9 Sharada — Chapter 10 (णमो अरिहन्ताणम्)
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Browse Classes & Books
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('study')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Lesson Study
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
