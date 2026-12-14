import React from 'react';
import { BookOpen, BookMarked, ClipboardCheck, Compass } from 'lucide-react';
import type { ChapterContent } from '../types/curriculum';

export type ActiveTab = 'study' | 'glossary' | 'exercises' | 'heritage' | 'library';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  chapter: ChapterContent;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab, chapter }) => {
  const navItems: {
    id: Exclude<ActiveTab, 'library'>;
    label: string;
    mobileLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'study', label: 'Lesson Study', mobileLabel: 'Study', icon: BookOpen },
    {
      id: 'glossary',
      label: chapter.glossaryTabLabel ?? 'Glossary & Prakrit',
      mobileLabel: 'Glossary',
      icon: BookMarked,
    },
    { id: 'exercises', label: 'Exercises', mobileLabel: 'Exercises', icon: ClipboardCheck },
    {
      id: 'heritage',
      label: chapter.swadhyayaTabLabel ?? '24 Tirthankaras',
      mobileLabel: chapter.swadhyayaMobileLabel ?? 'Heritage',
      icon: Compass,
    },
  ];

  return (
    <>
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('study')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded min-h-[40px] flex items-center"
          >
            शारदा संस्कृत-विद्या
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isActive
                      ? 'text-indigo-900 border-indigo-800 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('library')}
              className={`px-3.5 sm:px-4 py-2 min-h-[40px] md:min-h-0 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                activeTab === 'library'
                  ? 'bg-indigo-900 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              Class Library
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (Thumb Zone, <= 64px height) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-16 items-center">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-600 ${
                  isActive
                    ? 'text-indigo-900 font-semibold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                <span className="text-[11px] leading-none tracking-tight whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
