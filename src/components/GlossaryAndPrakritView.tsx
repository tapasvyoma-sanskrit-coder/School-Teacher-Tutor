import React, { useState } from 'react';
import { Search } from 'lucide-react';
import type { ChapterContent } from '../types/curriculum';
import { ChapterDropdown } from './ChapterDropdown';

interface GlossaryAndPrakritViewProps {
  chapter: ChapterContent;
  onSelectChapter?: (chapterId: string) => void;
}

export const GlossaryAndPrakritView: React.FC<GlossaryAndPrakritViewProps> = ({
  chapter,
  onSelectChapter,
}) => {
  const [query, setQuery] = useState('');

  const filteredGlossary = chapter.glossary.filter((entry) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.word.toLowerCase().includes(q) ||
      entry.sanskritMeaning.toLowerCase().includes(q) ||
      entry.hindiMeaning.toLowerCase().includes(q) ||
      entry.englishMeaning.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
      {/* Header */}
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
        <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-xs space-y-2">
          <div className="text-xs font-medium text-amber-300 font-devanagari">
            सर्वं शब्देन भासते · Vocabulary &amp; Grammar Notes
          </div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white">
            {chapter.glossaryTabLabel ?? 'Textbook Glossary & Prakrit Guide'}
          </h1>
          <p className="text-xs sm:text-sm text-indigo-100/90 max-w-3xl leading-relaxed">
            {chapter.glossarySubtitle ??
              'Complete vocabulary list from pages 135–138 with grammatical identification, Sanskrit synonyms, Hindi glosses, and English meanings, followed by the textbook’s introduction to Prakrit languages.'}
          </p>
        </div>
      </div>

      {/* Glossary Section */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              शब्दकोशः ({filteredGlossary.length} / {chapter.glossary.length} शब्दाः)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Filter by Sanskrit word, synonym, Hindi, or English meaning
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search vocabulary..."
              aria-label="Search glossary words"
              className="w-full min-h-[44px] sm:min-h-0 pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
            />
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredGlossary.map((item, idx) => (
            <div key={item.word} className="p-4 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-mono-tabular text-slate-400">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="text-base font-bold text-slate-900 font-devanagari">
                    {item.word}
                  </span>
                </div>
                <span className="text-xs font-medium text-indigo-800 font-devanagari shrink-0">
                  {item.grammarTag}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-800">
                {item.englishMeaning}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                <div>
                  <span className="text-slate-400">संस्कृत: </span>
                  <span className="font-devanagari">{item.sanskritMeaning}</span>
                </div>
                <div>
                  <span className="text-slate-400">हिन्दी: </span>
                  <span className="font-devanagari">{item.hindiMeaning}</span>
                </div>
              </div>
            </div>
          ))}
          {filteredGlossary.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-500">
              No glossary entries match “{query}”.
            </div>
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4 font-mono-tabular w-12">#</th>
                <th className="py-3 px-4">शब्दः (Word)</th>
                <th className="py-3 px-4">व्याकरणम् (Grammar)</th>
                <th className="py-3 px-4">संस्कृतार्थः (Sanskrit)</th>
                <th className="py-3 px-4">हिन्दी-अर्थः (Hindi)</th>
                <th className="py-3 px-4">English Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredGlossary.map((item, idx) => (
                <tr key={item.word} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 text-xs text-slate-400 font-mono-tabular">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900 font-devanagari text-base">
                    {item.word}
                  </td>
                  <td className="py-3 px-4 text-xs text-indigo-800 font-medium font-devanagari">
                    {item.grammarTag}
                  </td>
                  <td className="py-3 px-4 text-slate-700 font-devanagari">
                    {item.sanskritMeaning}
                  </td>
                  <td className="py-3 px-4 text-slate-700 font-devanagari">
                    {item.hindiMeaning}
                  </td>
                  <td className="py-3 px-4 text-slate-700">{item.englishMeaning}</td>
                </tr>
              ))}
              {filteredGlossary.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                    No glossary entries match “{query}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Prakrit Language Section (Chapter 10) */}
      {chapter.prakritNote && (
        <section className="space-y-5 sm:space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-devanagari">
              {chapter.prakritNote.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {chapter.prakritNote.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapter.prakritNote.dialects.map((dialect) => (
              <div
                key={dialect.name}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
                  {dialect.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {dialect.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
                प्राकृत-संस्कृत-तुलना (Prakrit to Sanskrit Equivalents)
              </h3>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-slate-100">
              {chapter.prakritNote.prakritSanskritPairs.map((pair) => (
                <div key={pair.prakrit} className="p-4 space-y-1.5">
                  <div className="text-base font-bold text-indigo-900 font-devanagari">
                    {pair.prakrit}
                  </div>
                  <div className="text-sm text-slate-800 font-devanagari">
                    संस्कृतम्: {pair.sanskrit}
                  </div>
                  <div className="text-xs text-slate-600">{pair.meaning}</div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">प्राकृतवाक्यम् (Prakrit)</th>
                    <th className="py-3 px-4">संस्कृतरूपान्तरम् (Sanskrit)</th>
                    <th className="py-3 px-4">English Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {chapter.prakritNote.prakritSanskritPairs.map((pair) => (
                    <tr key={pair.prakrit}>
                      <td className="py-3 px-4 font-semibold text-indigo-900 font-devanagari text-base">
                        {pair.prakrit}
                      </td>
                      <td className="py-3 px-4 text-slate-800 font-devanagari text-base">
                        {pair.sanskrit}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{pair.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Phonetics & Varna Comparison Tables (Chapter 11) */}
      {chapter.phoneticsNotes && (
        <section className="space-y-5 sm:space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-devanagari">
              {chapter.phoneticsNotes.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {chapter.phoneticsNotes.intro}
            </p>
          </div>

          <div className="space-y-5">
            {chapter.phoneticsNotes.tables.map((tbl) => (
              <div
                key={tbl.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="p-4 sm:p-5 border-b border-slate-200">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
                    {tbl.title}
                  </h3>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="md:hidden divide-y divide-slate-100">
                  {tbl.rows.map((row, rIdx) => (
                    <div key={`${tbl.id}-m-${rIdx}`} className="p-4 space-y-2">
                      <div className="text-xs font-bold text-indigo-900 font-devanagari">
                        {row[0]}
                      </div>
                      <div className="space-y-1.5 text-xs">
                        {row.slice(1).map((cell, cIdx) => (
                          <div key={`${tbl.id}-mc-${rIdx}-${cIdx}`} className="bg-slate-50 rounded-lg p-2.5">
                            <div className="font-semibold text-slate-500 font-devanagari">
                              {tbl.columns[cIdx + 1]}
                            </div>
                            <div className="text-slate-800 font-devanagari mt-0.5 leading-relaxed">
                              {cell}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        {tbl.columns.map((col) => (
                          <th key={col} className="py-3 px-4 font-devanagari">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={`${tbl.id}-r-${rIdx}`} className="align-top">
                          {row.map((cell, cIdx) => (
                            <td
                              key={`${tbl.id}-c-${rIdx}-${cIdx}`}
                              className={`py-3 px-4 font-devanagari leading-relaxed ${
                                cIdx === 0
                                  ? 'font-semibold text-indigo-950 whitespace-nowrap'
                                  : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {chapter.phoneticsNotes.footnote && (
            <p className="text-xs text-slate-500 font-devanagari">
              {chapter.phoneticsNotes.footnote}
            </p>
          )}
        </section>
      )}
    </div>
  );
};
