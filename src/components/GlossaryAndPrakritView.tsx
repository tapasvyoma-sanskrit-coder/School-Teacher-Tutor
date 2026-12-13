import React, { useState } from 'react';
import { Search } from 'lucide-react';
import type { ChapterContent } from '../types/curriculum';

interface GlossaryAndPrakritViewProps {
  chapter: ChapterContent;
}

export const GlossaryAndPrakritView: React.FC<GlossaryAndPrakritViewProps> = ({
  chapter,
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Class 9</span>
          <span aria-hidden="true">·</span>
          <span className="font-devanagari">शारदा</span>
          <span aria-hidden="true">·</span>
          <span className="font-devanagari">{chapter.sanskritNumber}: {chapter.titleSanskrit}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          सर्वं शब्देन भासते — Textbook Glossary & Prakrit Guide
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Complete vocabulary list from pages 135–138 with grammatical identification, Sanskrit synonyms, Hindi glosses, and English meanings, followed by the textbook’s introduction to Prakrit languages.
        </p>
      </div>

      {/* Glossary Section */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-devanagari">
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
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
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

      {/* Prakrit Language Section */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <h2 className="text-xl font-bold text-slate-900 font-devanagari">
            {chapter.prakritNote.title}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {chapter.prakritNote.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapter.prakritNote.dialects.map((dialect) => (
            <div
              key={dialect.name}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5"
            >
              <h3 className="text-base font-bold text-slate-900 font-devanagari">
                {dialect.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {dialect.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200">
            <h3 className="text-base font-bold text-slate-900 font-devanagari">
              प्राकृत-संस्कृत-तुलना (Prakrit to Sanskrit Equivalents)
            </h3>
          </div>
          <div className="overflow-x-auto">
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
    </div>
  );
};
