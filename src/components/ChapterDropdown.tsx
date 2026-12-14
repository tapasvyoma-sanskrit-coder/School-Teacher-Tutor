import React, { useId, useMemo } from 'react';
import { CHAPTER_CONTENT_REGISTRY } from '../data/curriculum';

interface ChapterDropdownProps {
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

export const ChapterDropdown: React.FC<ChapterDropdownProps> = ({
  activeChapterId,
  onSelectChapter,
}) => {
  const selectId = useId();

  const chapters = useMemo(
    () =>
      Object.values(CHAPTER_CONTENT_REGISTRY).sort(
        (a, b) => a.chapterNumber - b.chapterNumber
      ),
    []
  );

  if (chapters.length === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 shrink-0">
      <label
        htmlFor={selectId}
        className="text-xs font-semibold text-slate-500 whitespace-nowrap font-devanagari"
      >
        शारदा पाठः (Chapter):
      </label>
      <select
        id={selectId}
        value={activeChapterId}
        onChange={(e) => onSelectChapter(e.target.value)}
        className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-slate-900 font-devanagari focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
      >
        {chapters.map((ch) => (
          <option key={ch.id} value={ch.id}>
            {ch.sanskritNumber} (Ch. {ch.chapterNumber}) — {ch.titleSanskrit}
          </option>
        ))}
      </select>
    </div>
  );
};
