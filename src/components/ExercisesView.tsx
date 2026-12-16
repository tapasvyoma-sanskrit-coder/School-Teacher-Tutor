import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { ChapterContent } from '../types/curriculum';
import { ChapterDropdown } from './ChapterDropdown';

interface ExercisesViewProps {
  chapter: ChapterContent;
  onSelectChapter?: (chapterId: string) => void;
}

const PromptWithUnderline: React.FC<{
  prompt: string;
  underlineText?: string;
}> = ({ prompt, underlineText }) => {
  if (!underlineText || !prompt.includes(underlineText)) {
    return <>{prompt}</>;
  }
  const idx = prompt.indexOf(underlineText);
  const before = prompt.slice(0, idx);
  const after = prompt.slice(idx + underlineText.length);
  return (
    <>
      {before}
      <span className="underline decoration-indigo-700 decoration-2 underline-offset-4 font-bold text-indigo-950">
        {underlineText}
      </span>
      {after}
    </>
  );
};

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  chapter,
  onSelectChapter,
}) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);

  useEffect(() => {
    setRevealedIds({});
    setRevealAll(false);
  }, [chapter.id]);

  const toggleItem = (key: string) => {
    setRevealedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAll = () => {
    const next = !revealAll;
    setRevealAll(next);
    const updated: Record<string, boolean> = {};
    chapter.exercises.forEach((group) => {
      group.items.forEach((_, idx) => {
        updated[`${group.id}-${idx}`] = next;
      });
    });
    setRevealedIds(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{chapter.classLabel ?? 'Class 9'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-devanagari">
              {chapter.bookTitleSanskrit ?? 'शारदा'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-devanagari">
              {chapter.sanskritNumber}: {chapter.titleSanskrit}
            </span>
          </div>
          {onSelectChapter && (
            <ChapterDropdown
              activeChapterId={chapter.id}
              onSelectChapter={onSelectChapter}
            />
          )}
        </div>

        <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-medium text-amber-300 font-devanagari">
              अभ्यासाद् जायते सिद्धिः · Chapter {chapter.chapterNumber} Practice
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white">
              Textbook Exercises &amp; Answer Key
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
              Interactive practice questions and teacher answer keys from Chapter {chapter.chapterNumber} ({chapter.titleTranslit}).
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {revealAll ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{revealAll ? 'Hide All Answers' : 'Reveal All Answers'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-5 sm:space-y-6">
        {chapter.exercises.map((group) => (
          <section
            key={group.id}
            className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4"
          >
            <div className="pb-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
                {group.number}. {group.titleSanskrit}
              </h2>
              <span className="text-xs font-medium text-slate-500">
                {group.titleEnglish}
              </span>
            </div>

            {group.matchingOptions && group.matchingOptions.length > 0 && (
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-devanagari flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="font-semibold text-slate-600">
                  ख-स्तम्भः (Match Options):
                </span>
                {group.matchingOptions.map((opt) => (
                  <span key={opt} className="font-semibold text-indigo-950">
                    {opt}
                  </span>
                ))}
              </div>
            )}

            <div className="divide-y divide-slate-100">
              {group.items.map((item, idx) => {
                const key = `${group.id}-${idx}`;
                const isShown = Boolean(revealedIds[key]);
                return (
                  <div
                    key={key}
                    className="py-4 flex flex-col md:flex-row md:items-start md:justify-between gap-3 sm:gap-4"
                  >
                    <div className="space-y-2.5 flex-1">
                      <div className="flex items-baseline gap-2.5 sm:gap-3">
                        <span className="text-xs font-mono-tabular text-slate-400 shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <p className="text-sm sm:text-base font-medium text-slate-900 font-devanagari leading-relaxed">
                          <PromptWithUnderline
                            prompt={item.prompt}
                            underlineText={item.underlineText}
                          />
                        </p>
                      </div>

                      {isShown && (
                        <div className="ml-0 sm:ml-7 p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                          <div className="text-xs font-semibold text-indigo-800">
                            उत्तरम् (Answer)
                          </div>
                          <div className="text-sm sm:text-base font-semibold text-slate-900 font-devanagari">
                            {item.answer}
                          </div>
                          {item.note && (
                            <div className="text-xs text-slate-600 font-devanagari">
                              नियमः / टिप्पणी — {item.note}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItem(key)}
                      className={`w-full md:w-auto min-h-[44px] md:min-h-0 px-3.5 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                        isShown
                          ? 'bg-slate-100 border-slate-300 text-slate-700'
                          : 'bg-white border-slate-200 text-indigo-900 hover:bg-indigo-50'
                      }`}
                    >
                      {isShown ? 'Hide Answer' : 'Show Answer'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
