import React, { useState } from 'react';
import { BookOpen, ArrowRight, Layers, CheckCircle2, Clock, Download, Quote } from 'lucide-react';
import { CURRICULUM_CLASSES } from '../data/curriculum';

interface LibraryViewProps {
  activeChapterId: string;
  onOpenChapter: (chapterId: string) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  activeChapterId,
  onOpenChapter,
}) => {
  const initialClassId = activeChapterId.startsWith('class-10') ? 'class-10' : 'class-9';
  const [selectedClassId, setSelectedClassId] = useState<string>(initialClassId);

  const selectedClass =
    CURRICULUM_CLASSES.find((c) => c.id === selectedClassId) ?? CURRICULUM_CLASSES[3];

  const [selectedBookId, setSelectedBookId] = useState<string>(
    selectedClass.books[0]?.id ?? 'sharada-9'
  );

  const handleSelectClass = (classId: string) => {
    setSelectedClassId(classId);
    const cls = CURRICULUM_CLASSES.find((c) => c.id === classId);
    if (cls && cls.books[0]) {
      setSelectedBookId(cls.books[0].id);
    }
  };

  const selectedBook =
    selectedClass.books.find((b) => b.id === selectedBookId) ?? selectedClass.books[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      <section className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <span className="font-semibold text-indigo-950">Curriculum Archive</span>
            <span aria-hidden="true">·</span>
            <span>Classes 6 to 12</span>
            <span aria-hidden="true">·</span>
            <span>Modular Sanskrit Textbooks</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Class &amp; Textbook Library
          </h1>
          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            Organized by class, textbook, and chapter so students and teachers can explore NCERT Sanskrit books from a calm, structured study workspace. Class 9 Sharada (Chapters 1, 2, 10, 11) and Class 10 Shemushi Part II (Chapter 1: शुचिपर्यावरणम्) are ready with full translations and grammar notes.
          </p>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 flex flex-col justify-center space-y-3 border-t lg:border-t-0 lg:border-l border-stone-200">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 font-devanagari">
            <Quote className="w-4 h-4 shrink-0" />
            <span>पुस्तकालय-सुभाषितम् · On Study</span>
          </div>
          <blockquote className="space-y-2">
            <p className="text-sm sm:text-base font-semibold text-amber-100 font-devanagari leading-relaxed">
              आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः ।<br />
              नास्त्युद्यमसमो बन्धुः कृत्वा यं नावसीदति ॥
            </p>
            <p className="text-xs text-indigo-100/90 leading-relaxed">
              Diligent study is a student’s greatest companion — one who engages with learning diligently never regrets it.
            </p>
          </blockquote>
        </div>
      </section>

      {/* Class Level Selector */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="text-xs font-semibold text-slate-500 mb-3">
          Select Class Level
        </div>
        <div className="flex items-center sm:flex-wrap gap-2 overflow-x-auto pb-1 sm:pb-0">
          {CURRICULUM_CLASSES.map((cls) => {
            const isSelected = cls.id === selectedClass.id;
            const hasReadyBook = cls.books.some((b) => b.status === 'ready');
            return (
              <button
                key={cls.id}
                type="button"
                onClick={() => handleSelectClass(cls.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  isSelected
                    ? 'bg-indigo-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span className="font-mono-tabular">{cls.labelEnglish}</span>
                <span aria-hidden="true">·</span>
                <span className="font-devanagari">{cls.labelSanskrit}</span>
                {hasReadyBook && !isSelected && (
                  <span className="text-xs text-indigo-700 font-semibold">(Active)</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Books Grid for Selected Class */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-3 sm:space-y-4">
          <h2 className="text-sm font-semibold text-slate-700">
            Textbooks in {selectedClass.labelEnglish}
          </h2>
          <div className="space-y-3">
            {selectedClass.books.map((book) => {
              const isSelected = selectedBook?.id === book.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => setSelectedBookId(book.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? 'bg-white border-indigo-800 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                    <span>{book.board}</span>
                    <span>
                      {book.status === 'ready' ? 'Demo Ready' : 'Scheduled'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-lg font-bold text-slate-900 font-devanagari">
                      {book.titleSanskrit}
                    </span>
                    <span className="text-sm font-medium text-slate-600">
                      ({book.titleEnglish})
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {book.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapters List for Selected Book */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
          {selectedBook ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{selectedClass.labelEnglish}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedBook.board}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                    <span className="font-devanagari">{selectedBook.titleSanskrit}</span>{' '}
                    <span className="text-slate-500 font-medium">
                      — {selectedBook.titleEnglish}
                    </span>
                  </h2>
                </div>
                <div className="text-xs text-slate-500 font-mono-tabular shrink-0">
                  {selectedBook.chapters.length > 0
                    ? `${selectedBook.chapters.length} Chapters Indexed`
                    : 'Awaiting Chapter Upload'}
                </div>
              </div>

              {selectedBook.chapters.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {selectedBook.chapters.map((ch) => {
                    const isReady = ch.status === 'ready';
                    const isCurrent = ch.id === activeChapterId;
                    return (
                      <div
                        key={ch.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono-tabular font-semibold text-slate-700">
                              Ch. {ch.chapterNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-devanagari">{ch.sanskritNumber}</span>
                            {ch.pageRange && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{ch.pageRange}</span>
                              </>
                            )}
                          </div>
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-bold text-slate-900 font-devanagari">
                              {ch.titleSanskrit}
                            </h3>
                            <span className="text-xs sm:text-sm text-slate-600">
                              {ch.titleEnglish}
                            </span>
                          </div>
                        </div>

                        <div className="shrink-0 flex flex-wrap items-center gap-2">
                          {isReady ? (
                            <>
                              {ch.textbookPdf && (
                                <a
                                  href={ch.textbookPdf.url}
                                  download={ch.textbookPdf.fileName}
                                  className="min-h-[44px] sm:min-h-0 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>PDF</span>
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => onOpenChapter(ch.id)}
                                className="flex-1 sm:flex-initial min-h-[44px] sm:min-h-0 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-900 text-white hover:bg-indigo-800 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>
                                  {isCurrent ? 'Continue Lesson' : 'Open Chapter Study'}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 whitespace-nowrap">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Ready for PDF import</span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center space-y-3">
                  <div className="mx-auto w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 max-w-md mx-auto">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Textbook Slot Prepared
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Share the chapter PDFs for {selectedClass.labelEnglish} ({selectedBook.titleEnglish}) to populate word-by-word Vibhakti-Karaka, Sandhi, Samasa, and trilingual sentence notes here.
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>

      {/* Teacher Scalability Architecture Note */}
      <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-white border border-slate-200 text-indigo-800 shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">
              Built for All Classes & Textbooks
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              Every class, book, and chapter follows a unified Sanskrit curriculum schema: full text segmentation, karaka-vibhakti grammar tags, sandhi/samasa analysis, multilingual translations (English, Hindi, Telugu, Kannada, Bengali), glossary, and answer keys.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenChapter('class-10-shemushi-ch1')}
          className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Open Class 10 Shemushi Ch. 1
        </button>
      </div>
    </div>
  );
};
