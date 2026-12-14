import React from 'react';
import {
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Compass,
  LogIn,
  MessageSquarePlus,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import type { ChapterContent } from '../types/curriculum';

export type ActiveTab =
  | 'study'
  | 'glossary'
  | 'exercises'
  | 'heritage'
  | 'feedback'
  | 'admin'
  | 'library';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  chapter: ChapterContent;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  chapter,
}) => {
  const { authReady, user, profile, isAdmin, needsRegistration, openAuthModal } =
    useAuth();

  const bottomNavItems: {
    id: 'study' | 'glossary' | 'exercises' | 'heritage' | 'feedback';
    label: string;
    mobileLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'study',
      label: 'Lesson Study',
      mobileLabel: 'Study',
      icon: BookOpen,
    },
    {
      id: 'glossary',
      label: chapter.glossaryTabLabel ?? 'Glossary & Prakrit',
      mobileLabel: 'Glossary',
      icon: BookMarked,
    },
    {
      id: 'exercises',
      label: 'Exercises',
      mobileLabel: 'Exercises',
      icon: ClipboardCheck,
    },
    {
      id: 'heritage',
      label: chapter.swadhyayaTabLabel ?? '24 Tirthankaras',
      mobileLabel: chapter.swadhyayaMobileLabel ?? 'Heritage',
      icon: Compass,
    },
    {
      id: 'feedback',
      label: 'Feedback',
      mobileLabel: 'Feedback',
      icon: MessageSquarePlus,
    },
  ];

  const displayName = profile?.fullName
    ? profile.fullName.split(' ')[0]
    : user?.displayName?.split(' ')[0] ?? 'Account';

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 md:gap-4">
          <button
            type="button"
            onClick={() => onSelectTab('study')}
            className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded min-h-[40px] flex items-center"
          >
            सुप्रिया विद्या
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-3 lg:gap-5 text-xs lg:text-sm font-medium text-slate-600 overflow-x-auto"
          >
            {bottomNavItems.map((item) => {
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

            {isAdmin && (
              <button
                type="button"
                onClick={() => onSelectTab('admin')}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  activeTab === 'admin'
                    ? 'text-indigo-900 border-indigo-800 font-semibold'
                    : 'text-amber-800 border-transparent hover:text-indigo-900 hover:border-slate-300'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </button>
            )}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isAdmin && (
              <button
                type="button"
                onClick={() => onSelectTab('admin')}
                className={`md:hidden px-2.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-indigo-900 border-indigo-900 text-white'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}

            <button
              type="button"
              disabled={!authReady}
              onClick={() =>
                openAuthModal(
                  !user
                    ? 'login'
                    : needsRegistration
                      ? 'register'
                      : 'account'
                )
              }
              className={`px-2.5 sm:px-3 py-2 min-h-[40px] md:min-h-[36px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                needsRegistration
                  ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                  : user
                    ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                    : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
              aria-label={
                user ? `Account for ${displayName}` : 'Sign in or register'
              }
            >
              {user ? (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-indigo-800 shrink-0" />
                  <span className="hidden sm:inline max-w-[110px] truncate">
                    {needsRegistration ? 'Complete Setup' : displayName}
                  </span>
                </>
              ) : (
                <>
                  <LogIn className="w-3.5 h-3.5 text-indigo-800 shrink-0" />
                  <span>Sign In</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('library')}
              className={`px-2.5 sm:px-3.5 py-2 min-h-[40px] md:min-h-[36px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                activeTab === 'library'
                  ? 'bg-indigo-900 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <span className="sm:hidden">Library</span>
              <span className="hidden sm:inline">Class Library</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (Thumb Zone, <= 64px height) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {bottomNavItems.map((item) => {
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
                <Icon
                  className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
                />
                <span className="text-[10px] leading-none tracking-tight whitespace-nowrap">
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
