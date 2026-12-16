import React from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Languages,
  Lock,
  LogIn,
  LogOut,
  MessageSquarePlus,
  Quote,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const SANSKRIT_QUOTATIONS = [
  {
    sanskrit:
      'विद्या ददाति विनयं विनयाद् याति पात्रताम् ।\nपात्रत्वात् धनमाप्नोति धनाद् धर्मं ततः सुखम् ॥',
    english:
      'Knowledge bestows humility; from humility comes worthiness; from worthiness one attains capability, righteousness, and lasting joy.',
    source: 'हितोपदेशः',
  },
  {
    sanskrit:
      'न चोरहार्यं न च राजहार्यं न भ्रातृभाज्यं न च भारकारि ।\nव्यये कृते वर्धत एव नित्यं विद्याधनं सर्वधनप्रधानम् ॥',
    english:
      'Neither stolen by thieves nor seized by rulers, neither divided nor burdensome — the wealth of learning grows forever when shared.',
    source: 'सुभाषितरत्नभाण्डागारम्',
  },
  {
    sanskrit: 'सा विद्या या विमुक्तये । अभ्यासाद् जायते सिद्धिः ॥',
    english:
      'True knowledge is that which frees the mind; through steady practice, mastery is born.',
    source: 'विष्णुपुराणम् · संस्कृतसुभाषितम्',
  },
];

export const LoginGateView: React.FC = () => {
  const { user, needsRegistration, openAuthModal, logout } = useAuth();

  const isPendingRegistration = Boolean(user && needsRegistration);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
      {/* Split Hero Gateway (Lightweight Quotations Only) */}
      <section className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Brand, Login-First Notice & Actions */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-indigo-900">
              <span className="font-devanagari font-semibold">सुप्रिया विद्या</span>
              <span aria-hidden="true" className="text-stone-400">·</span>
              <span className="text-stone-600">Classes 6 to 12 NCERT Portal</span>
              <span aria-hidden="true" className="text-stone-400">·</span>
              <span className="text-stone-600">Guided by Supriya Taral</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight">
                Read Sanskrit with Clarity, Joy &amp; Word-by-Word Mastery
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Explore complete NCERT Sanskrit chapters with interactive word splits
                (पदच्छेदः), Vibhakti-Karaka grammar insights, Sandhi and Samasa breakdowns,
                5-language translations, and textbook answer keys designed for attentive students.
              </p>
            </div>

            {/* Mandatory Login-First Notice */}
            <div className="rounded-xl border border-amber-300 bg-amber-50/90 p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
                <Lock className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  {isPendingRegistration
                    ? 'Complete Your Student or Teacher Registration to Continue'
                    : 'Login Required to Access & Read Learning Resources'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                {isPendingRegistration
                  ? `You are signed in as ${user?.email}. Please save your class, role, and school profile once to unlock all chapters, textbook PDFs, glossaries, and exercises.`
                  : 'To read chapters, view or download textbook PDFs, explore word-by-word grammar, and practice exercises, you must sign in and register first.'}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {isPendingRegistration ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Complete Registration to Unlock</span>
                </button>
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-slate-700 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Switch Account</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In to Read Resources</span>
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-950 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>New Student / Teacher Registration</span>
                </button>
              </div>
            )}
            <p className="text-xs text-stone-500">
              Free student and teacher registration with Google Sign-In · Instant access after registration.
            </p>
          </div>
        </div>

        {/* Right Column: Inspiring Sanskrit Quotations Only (Zero Heavy Pictures) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-stone-200">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 font-devanagari">
              <Quote className="w-4 h-4 shrink-0" />
              <span>सुभाषित-मुक्तावलिः · Inspiring Sanskrit Quotations</span>
            </div>
          </div>

          <div className="space-y-4">
            {SANSKRIT_QUOTATIONS.map((item, idx) => (
              <blockquote
                key={idx}
                className="rounded-xl bg-white/8 border border-white/15 p-4 space-y-2"
              >
                <p className="text-sm sm:text-base font-semibold text-amber-100 font-devanagari whitespace-pre-line leading-relaxed">
                  {item.sanskrit}
                </p>
                <p className="text-xs text-indigo-100/90 leading-relaxed">
                  {item.english}
                </p>
                <footer className="text-[11px] font-medium text-amber-300/90 font-devanagari">
                  — {item.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Feature Strip Below Hero Split */}
      <section aria-label="What you unlock after signing in" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Inside the Learning Portal (Unlocked After Sign-In)
          </h2>
          <span className="text-xs text-stone-500">
            Structured for daily reading, exam revision &amp; classroom guidance
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-900 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Word-by-Word Grammar
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tap any word in a sentence to inspect its root/dhatu, Vibhakti-Karaka role, Sandhi split, and Samasa compound.
            </p>
          </div>

          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <Languages className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              5 Translation Languages
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Study with English by default or switch anytime via dropdown to Hindi, Telugu, Kannada, and Bengali.
            </p>
          </div>

          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Textbook PDFs &amp; Exercises
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Read original NCERT Sharada &amp; Shemushi (Part II) chapter PDFs, searchable word glossaries, and interactive answer keys.
            </p>
          </div>

          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
              <MessageSquarePlus className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              Feedback &amp; Corrections
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ask questions, report typos, or suggest translation improvements directly to your Sanskrit teacher.
            </p>
          </div>
        </div>

        <div className="bg-white border border-stone-200/90 rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-800 shrink-0" />
            <span>
              Currently featuring Class 9 Sharada (Ch. 1, 2, 10 &amp; 11) and Class 10 Shemushi Part II (Ch. 1: शुचिपर्यावरणम्) with full grammar and exercises.
            </span>
          </div>
          <button
            type="button"
            onClick={() => openAuthModal(isPendingRegistration ? 'register' : 'login')}
            className="font-semibold text-indigo-900 hover:text-indigo-700 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer text-left sm:text-right"
          >
            {isPendingRegistration ? 'Complete Registration →' : 'Sign In Now →'}
          </button>
        </div>
      </section>
    </div>
  );
};
