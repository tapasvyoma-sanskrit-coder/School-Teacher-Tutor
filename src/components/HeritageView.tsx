import React from 'react';
import type { ChapterContent } from '../types/curriculum';

interface HeritageViewProps {
  chapter: ChapterContent;
}

export const HeritageView: React.FC<HeritageViewProps> = ({ chapter }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Class 9</span>
          <span aria-hidden="true">·</span>
          <span className="font-devanagari">शारदा</span>
          <span aria-hidden="true">·</span>
          <span>Pages 142–144</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          स्वाध्यायान्मा प्रमदः — 24 Tirthankaras & Sacred Tirthas
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Cultural and historical self-study annex from Chapter 10 listing the twenty-four Tirthankaras with their traditional emblems (लाञ्छनानि) and twelve renowned Jain pilgrimage centres across India.
        </p>
      </div>

      {/* Cultural Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {chapter.culturalHighlights.map((highlight) => (
          <div
            key={highlight.title}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-2"
          >
            <h2 className="text-base font-bold text-slate-900 font-devanagari">
              {highlight.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {highlight.body}
            </p>
          </div>
        ))}
      </div>

      {/* 24 Tirthankaras */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 font-devanagari">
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

      {/* 12 Sacred Tirthas */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 font-devanagari">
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
    </div>
  );
};
