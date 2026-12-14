import React from 'react';
import type { ChapterContent } from '../types/curriculum';
import { ChapterDropdown } from './ChapterDropdown';

interface HeritageViewProps {
  chapter: ChapterContent;
  onSelectChapter?: (chapterId: string) => void;
}

export const HeritageView: React.FC<HeritageViewProps> = ({
  chapter,
  onSelectChapter,
}) => {
  if (chapter.swadhyayaAnnex) {
    const annex = chapter.swadhyayaAnnex;
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Class 9</span>
              <span aria-hidden="true">·</span>
              <span className="font-devanagari">शारदा</span>
              <span aria-hidden="true">·</span>
              <span>{annex.pageRange}</span>
            </div>
            {onSelectChapter && (
              <ChapterDropdown
                activeChapterId={chapter.id}
                onSelectChapter={onSelectChapter}
              />
            )}
          </div>
          <div className="space-y-2 max-w-3xl">
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 font-devanagari">
              {annex.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {annex.subtitle}
            </p>
          </div>
        </div>

        {/* Paniniya-Shiksha Sutras (Page 158) */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {annex.sutrasTitle}
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {annex.sutras.map((item) => (
              <div
                key={item.number}
                className="p-4 sm:px-5 sm:py-4 grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-2.5">
                  <span className="text-xs font-mono-tabular font-semibold text-indigo-800 shrink-0">
                    ({item.number})
                  </span>
                  <span className="text-base font-bold text-slate-900 font-devanagari">
                    {item.sutra}
                  </span>
                </div>
                <div className="md:col-span-7 text-xs sm:text-sm text-slate-700 font-devanagari leading-relaxed">
                  {item.meaning}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6-Sthana Varna Articulatory Matrix (Pages 154–157) */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {annex.matrixTitle}
            </h2>
            <p className="text-xs text-slate-500">{annex.matrixSubtitle}</p>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="lg:hidden divide-y divide-slate-100">
            {annex.varnaMatrix.map((row) => (
              <div key={row.sthana} className="p-4 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-bold text-indigo-950 font-devanagari">
                    {row.sthana} — {row.varnaGroup}
                  </span>
                  <span className="text-xs text-slate-600 font-devanagari">
                    करणम्: {row.karana}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-devanagari">
                  {row.samvrtaSvara !== '—' && (
                    <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200">
                      <span className="font-semibold text-indigo-900">संवृत-स्वरः: </span>
                      <span className="font-bold text-slate-900">{row.samvrtaSvara}</span>
                    </div>
                  )}
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-500">विवृत (स्वराः): </span>
                    <span className="text-slate-900">{row.vivrtaSvara}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-500">स्पृष्ट (स्पर्शाः): </span>
                    <span className="text-slate-900">{row.sprshta}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-500">ईषत्-स्पृष्ट (अन्तःस्थाः): </span>
                    <span className="text-slate-900">{row.ishatSprshta}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-500">ईषद्-विवृत (ऊष्म/अयोगवाह): </span>
                    <span className="text-slate-900">{row.ishadVivrta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 8-Column Matrix */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600 font-devanagari">
                  <th className="py-3 px-3">स्थानम्</th>
                  <th className="py-3 px-3">करणम्</th>
                  <th className="py-3 px-3">संवृत (स्वरः)</th>
                  <th className="py-3 px-3">विवृत (स्वराः)</th>
                  <th className="py-3 px-3">स्पृष्ट (स्पर्शाः)</th>
                  <th className="py-3 px-3">ईषत्-स्पृष्ट (अन्तःस्थाः)</th>
                  <th className="py-3 px-3">ईषद्-विवृत (ऊष्म / अयोगवाह)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-devanagari">
                {annex.varnaMatrix.map((row) => (
                  <tr key={row.sthana} className="align-top hover:bg-slate-50/60">
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-bold text-indigo-950">{row.sthana}</div>
                      <div className="text-xs text-slate-500">{row.varnaGroup}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-700 whitespace-nowrap">{row.karana}</td>
                    <td className="py-3 px-3 font-bold text-indigo-900">{row.samvrtaSvara}</td>
                    <td className="py-3 px-3 text-slate-800">{row.vivrtaSvara}</td>
                    <td className="py-3 px-3 text-slate-800 whitespace-nowrap">{row.sprshta}</td>
                    <td className="py-3 px-3 text-slate-800">{row.ishatSprshta}</td>
                    <td className="py-3 px-3 text-slate-800">{row.ishadVivrta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Class 9</span>
            <span aria-hidden="true">·</span>
            <span className="font-devanagari">शारदा</span>
            <span aria-hidden="true">·</span>
            <span>Pages 142–144</span>
          </div>
          {onSelectChapter && (
            <ChapterDropdown
              activeChapterId={chapter.id}
              onSelectChapter={onSelectChapter}
            />
          )}
        </div>
        <div className="space-y-2 max-w-3xl">
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900">
            स्वाध्यायान्मा प्रमदः — 24 Tirthankaras & Sacred Tirthas
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Cultural and historical self-study annex from Chapter 10 listing the twenty-four Tirthankaras with their traditional emblems (लाञ्छनानि) and twelve renowned Jain pilgrimage centres across India.
          </p>
        </div>
      </div>

      {/* Cultural Highlights */}
      {chapter.culturalHighlights && chapter.culturalHighlights.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chapter.culturalHighlights.map((highlight) => (
            <div
              key={highlight.title}
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2"
            >
              <h2 className="text-base font-bold text-slate-900 font-devanagari">
                {highlight.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {highlight.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 24 Tirthankaras */}
      {chapter.tirthankaras && chapter.tirthankaras.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              चतुर्विंशतिः तीर्थङ्कराः (24 Tirthankaras & Symbols)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-200">
            {chapter.tirthankaras.map((t) => (
              <div
                key={t.number}
                className="bg-white p-4 flex items-start gap-3"
              >
                <span className="text-xs font-mono-tabular font-semibold text-indigo-800 w-7 shrink-0 pt-0.5">
                  {String(t.number).padStart(2, '0')}.
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-900 font-devanagari">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-600 font-devanagari">
                    प्रतीकम्: {t.symbol}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 12 Sacred Tirthas */}
      {chapter.tirthas && chapter.tirthas.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              द्वादश प्रसिद्धानि जैनतीर्थस्थानानि (12 Sacred Pilgrimage Centres)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-200">
            {chapter.tirthas.map((place, idx) => (
              <div key={place.name} className="bg-white p-4 flex items-start gap-3">
                <span className="text-xs font-mono-tabular text-slate-400 w-6 shrink-0 pt-0.5">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900 font-devanagari">
                    {place.name}
                  </div>
                  <div className="text-xs text-slate-600 font-devanagari mt-0.5">
                    {place.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
