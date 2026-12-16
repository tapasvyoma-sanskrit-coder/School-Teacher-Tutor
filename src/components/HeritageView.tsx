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
              <span>{chapter.classLabel ?? 'Class 9'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-devanagari">{chapter.bookTitleSanskrit ?? 'शारदा'}</span>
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
          <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-xs space-y-2">
            <div className="text-xs font-medium text-amber-300 font-devanagari">
              स्वाध्यायान्मा प्रमदः · {annex.pageRange}
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white font-devanagari">
              {annex.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 max-w-3xl leading-relaxed">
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

  if (chapter.literaryHeritageAnnex) {
    const lit = chapter.literaryHeritageAnnex;
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{chapter.classLabel ?? 'Class 9'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-devanagari">{chapter.bookTitleSanskrit ?? 'शारदा'}</span>
              <span aria-hidden="true">·</span>
              <span>{lit.pageRange}</span>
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
              साहित्यपरिचयः · {lit.pageRange}
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white font-devanagari">
              {lit.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 max-w-3xl leading-relaxed">
              {lit.subtitle}
            </p>
          </div>
        </div>

        {/* Poet & Literary Introduction */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3 space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {lit.poetIntro.sectionTitle}
            </h2>
            <p className="text-sm font-semibold text-indigo-900 font-devanagari">
              {lit.poetIntro.poetName}
            </p>
          </div>
          <p className="text-sm sm:text-base text-slate-900 font-devanagari leading-relaxed">
            {lit.poetIntro.bio}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {lit.poetIntro.bioEnglish}
          </p>
          <div className="pt-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              सुप्रसिद्धाः कृतयः (Notable Works & Journal)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {lit.poetIntro.notableWorks.map((work) => (
                <div
                  key={work.title}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-0.5"
                >
                  <div className="text-sm font-bold text-slate-900 font-devanagari">
                    {work.title}
                  </div>
                  <div className="text-xs text-slate-600">{work.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Swadhyaya: Panchasheela & Closing Shlokas */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {lit.swadhyayaSection.sectionTitle}
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-indigo-950 font-devanagari">
              {lit.swadhyayaSection.panchasheelaTitle}
            </h3>
            <p className="text-sm text-slate-800 font-devanagari leading-relaxed">
              {lit.swadhyayaSection.panchasheelaIntro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {lit.swadhyayaSection.panchasheelaItems.map((item, idx) => (
                <div
                  key={item.term}
                  className="p-3.5 rounded-lg bg-indigo-50/70 border border-indigo-200 space-y-1"
                >
                  <div className="text-xs font-mono-tabular font-semibold text-indigo-800">
                    {idx + 1}.
                  </div>
                  <div className="text-sm font-bold text-slate-900 font-devanagari">
                    {item.term}
                  </div>
                  <div className="text-xs text-slate-600">{item.meaning}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
              {lit.swadhyayaSection.closingShlokasTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {lit.swadhyayaSection.closingShlokas.map((shloka, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1 font-devanagari text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                    {shloka.lines.map((line, lIdx) => (
                      <div key={lIdx}>{line}</div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200 pt-2.5">
                    {shloka.translation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Speech Competition Rubric & Group Discussion */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {lit.activitySection.sectionTitle}
            </h2>
            <h3 className="text-sm sm:text-base font-bold text-indigo-950 font-devanagari">
              {lit.activitySection.speechCompetitionTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 font-devanagari leading-relaxed">
              {lit.activitySection.speechInstruction}
            </p>
          </div>

          {/* Mobile Stacked Rubric Cards */}
          <div className="lg:hidden divide-y divide-slate-100">
            {lit.activitySection.rubricRows.map((row) => (
              <div key={row.criterion} className="p-4 space-y-2.5">
                <div>
                  <span className="text-base font-bold text-indigo-950 font-devanagari">
                    {row.criterion}
                  </span>
                  <span className="text-xs text-slate-500 ml-2">
                    ({row.criterionEnglish})
                  </span>
                </div>
                <div className="space-y-1.5">
                  {row.descriptors.map((desc, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs font-devanagari"
                    >
                      <span className="font-bold text-indigo-900 shrink-0 min-w-[20px]">
                        अङ्कः {lit.activitySection.rubricScores[idx]}
                      </span>
                      <span className="text-slate-800 leading-relaxed">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 6-Column Rubric Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-700 font-devanagari">
                  <th className="py-3 px-4 w-40">मानदण्डः / अङ्कयोजना</th>
                  {lit.activitySection.rubricScores.map((score) => (
                    <th key={score} className="py-3 px-3 text-center">
                      अङ्कः {score}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-devanagari">
                {lit.activitySection.rubricRows.map((row) => (
                  <tr key={row.criterion} className="align-top hover:bg-slate-50/60">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-indigo-950">{row.criterion}</div>
                      <div className="text-xs text-slate-500 font-sans">
                        {row.criterionEnglish}
                      </div>
                    </td>
                    {row.descriptors.map((desc, idx) => (
                      <td key={idx} className="py-3.5 px-3 text-slate-800 leading-relaxed">
                        {desc}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 sm:p-6 border-t border-slate-200 bg-slate-50/70 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
              {lit.activitySection.groupDiscussionTitle}
            </h3>
            <p className="text-sm text-slate-900 font-devanagari leading-relaxed">
              {lit.activitySection.groupDiscussionPrompt}
            </p>
            <p className="text-xs text-slate-600">
              {lit.activitySection.groupDiscussionEnglish}
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (chapter.practicalAnnex) {
    const p = chapter.practicalAnnex;
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{chapter.classLabel ?? 'Class 9'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-devanagari">{chapter.bookTitleSanskrit ?? 'शारदा'}</span>
              <span aria-hidden="true">·</span>
              <span>{p.pageRange}</span>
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
              व्यावहारिक-अभ्यासः · {p.pageRange}
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white font-devanagari">
              {p.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 max-w-3xl leading-relaxed">
              {p.subtitle}
            </p>
          </div>
        </div>

        {/* Compound Interest (अत्र इदम् अवधेयम् — चक्रवृद्ध्यंशः) */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {p.conceptSection.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-900 font-devanagari leading-relaxed">
              {p.conceptSection.introSanskrit}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {p.conceptSection.introEnglish}
            </p>
            <div className="p-4 rounded-lg bg-indigo-50/70 border border-indigo-200 space-y-1.5">
              <div className="text-xs font-semibold text-indigo-950 font-devanagari">
                {p.conceptSection.workedExampleTitle}
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-800 font-devanagari">
                {p.conceptSection.workedExampleSteps.map((step, i) => (
                  <li key={i}>• {step}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/70">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
              {p.conceptSection.tableTitle}
            </h3>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-slate-100">
            {p.conceptSection.tableRows.map((row) => (
              <div key={row[0]} className="p-4 space-y-2 text-xs">
                <div className="font-bold text-indigo-950 font-devanagari">
                  वर्षम् {row[0]}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {row.slice(1).map((cell, cIdx) => (
                    <div key={cIdx} className="bg-slate-50 rounded-lg p-2">
                      <div className="text-slate-500 font-devanagari">
                        {p.conceptSection.tableColumns[cIdx + 1]}
                      </div>
                      <div className="font-semibold text-slate-900 font-mono-tabular mt-0.5">
                        ₹ {cell}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-700 font-devanagari">
                  {p.conceptSection.tableColumns.map((col) => (
                    <th key={col} className="py-3 px-4">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {p.conceptSection.tableRows.map((row) => (
                  <tr key={row[0]} className="hover:bg-slate-50/60">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2.5 px-4 font-mono-tabular ${
                          cIdx === 0
                            ? 'font-bold text-indigo-950 font-devanagari'
                            : cIdx === 3
                              ? 'font-semibold text-emerald-800'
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

          <div className="p-5 sm:p-6 border-t border-slate-200 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {p.conceptSection.summaryPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 font-devanagari"
                >
                  {pt}
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <p className="text-sm sm:text-base text-slate-900 font-devanagari leading-relaxed">
                {p.conceptSection.inferenceSanskrit}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {p.conceptSection.inferenceEnglish}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-indigo-950 font-devanagari">
                  {p.conceptSection.calculationTaskTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-800 font-devanagari mt-1">
                  {p.conceptSection.calculationPrompt}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {p.conceptSection.calculationAnswer.map((calc) => (
                  <div
                    key={calc.label}
                    className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-1 text-xs sm:text-sm"
                  >
                    <div className="font-bold text-slate-900 font-devanagari">
                      {calc.label}
                    </div>
                    <div className="text-emerald-800 font-semibold font-devanagari">
                      चक्रवृद्ध्यंश-सहितं धनम्: {calc.compoundAmount}
                    </div>
                    <div className="text-slate-600 font-devanagari">
                      साधारणवृद्ध्यंशेन सह धनम्: {calc.simpleAmount}
                    </div>
                    <div className="text-indigo-900 font-medium font-devanagari">
                      अतिरिक्तः लाभः (Difference): {calc.difference}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Swadhyaya: Bank / Post Office Field Visit & 9 Schemes */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3 space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {p.swadhyayaSection.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-900 font-devanagari leading-relaxed">
              {p.swadhyayaSection.promptSanskrit}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {p.swadhyayaSection.promptEnglish}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-indigo-950 font-devanagari">
              {p.swadhyayaSection.schemesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {p.swadhyayaSection.schemes.map((scheme, idx) => (
                <div
                  key={scheme.sanskritName}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="text-xs font-mono-tabular font-semibold text-indigo-800">
                    {String(idx + 1).padStart(2, '0')}.
                  </div>
                  <div className="text-sm font-bold text-slate-900 font-devanagari">
                    {scheme.sanskritName}
                  </div>
                  <div className="text-xs font-semibold text-indigo-900">
                    {scheme.englishName}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {scheme.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practical Activities (यस्तु क्रियावान् मनुजः स विद्वान्) */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {p.activitiesSection.sectionTitle}
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {p.activitiesSection.activities.map((act) => (
              <div key={act.number} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-mono-tabular font-bold text-indigo-800 shrink-0">
                    ({act.number})
                  </span>
                  <p className="text-sm sm:text-base font-medium text-slate-900 font-devanagari leading-relaxed">
                    {act.promptSanskrit}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 pl-6 leading-relaxed">
                  {act.promptEnglish}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (chapter.samasaHeritageAnnex) {
    const s = chapter.samasaHeritageAnnex;
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{chapter.classLabel ?? 'Class 10'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-devanagari">
                {chapter.bookTitleSanskrit ?? 'शेमुषी (द्वितीयो भागः)'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{s.pageRange}</span>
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
              योग्यताविस्तारः · {s.pageRange}
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white font-devanagari">
              {s.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 max-w-3xl leading-relaxed">
              {s.subtitle}
            </p>
          </div>
        </div>

        {/* Samasa Complete Grammar Guide */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4 space-y-2">
            <h2 className="text-base sm:text-xl font-bold text-slate-900 font-devanagari">
              {s.samasaIntro.sectionTitle}
            </h2>
            <p className="text-sm text-slate-800 font-devanagari leading-relaxed">
              {s.samasaIntro.definition}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {s.samasaIntro.typesSummary.map((label) => (
                <span
                  key={label}
                  className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-950 font-devanagari"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {s.samasaIntro.types.map((stype) => (
              <div
                key={stype.number}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-indigo-950 font-devanagari">
                      {stype.number}. {stype.name}
                    </h3>
                    <span className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md font-devanagari">
                      {stype.formula}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-devanagari leading-relaxed">
                    {stype.explanation}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {stype.examples.map((ex) => (
                    <div
                      key={ex.compound}
                      className="bg-white border border-slate-200 rounded-lg p-3 space-y-0.5"
                    >
                      <div className="text-sm font-bold text-slate-900 font-devanagari">
                        {ex.compound}
                      </div>
                      <div className="text-xs text-indigo-900 font-devanagari">
                        {ex.vigraha}
                      </div>
                      {ex.note && (
                        <div className="text-[11px] text-slate-500 font-devanagari">
                          {ex.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {stype.subtypes && stype.subtypes.length > 0 && (
                  <div className="pt-2 space-y-4 border-t border-slate-200">
                    {stype.subtypes.map((sub) => (
                      <div key={sub.name} className="space-y-2.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm sm:text-base font-bold text-slate-900 font-devanagari">
                            {sub.name}
                          </h4>
                          <span className="text-xs font-medium text-indigo-800 font-devanagari">
                            {sub.formula}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 font-devanagari leading-relaxed">
                          {sub.explanation}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                          {sub.examples.map((ex) => (
                            <div
                              key={ex.compound}
                              className="bg-white border border-slate-200 rounded-lg p-3 space-y-0.5"
                            >
                              <div className="text-sm font-bold text-slate-900 font-devanagari">
                                {ex.compound}
                              </div>
                              <div className="text-xs text-indigo-900 font-devanagari">
                                {ex.vigraha}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Poet Introduction */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3">
          <div className="border-b border-slate-100 pb-3 space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {s.poetIntro.sectionTitle}
            </h2>
            <p className="text-sm font-semibold text-indigo-900 font-devanagari">
              {s.poetIntro.poetName}
            </p>
          </div>
          <p className="text-sm sm:text-base text-slate-900 font-devanagari leading-relaxed">
            {s.poetIntro.bio}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {s.poetIntro.bioEnglish}
          </p>
        </section>

        {/* Bhava Vistara: Panchamahabhuta & Environmental Verses */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3 space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-devanagari">
              {s.bhavaVistara.sectionTitle}
            </h2>
            <p className="text-sm text-slate-800 font-devanagari leading-relaxed">
              {s.bhavaVistara.introSanskrit}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {s.bhavaVistara.introEnglish}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {s.bhavaVistara.verses.map((v) => (
              <div
                key={v.topic}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-indigo-900 font-devanagari">
                    {v.topic}
                  </div>
                  <div className="font-devanagari text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                    {v.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200 pt-2">
                  {v.meaning}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tatsama-Tadbhava & Gitika Chhandas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 space-y-1">
              <h2 className="text-base font-bold text-slate-900 font-devanagari">
                {s.tatsamaTadbhava.sectionTitle}
              </h2>
              <p className="text-xs text-slate-600 font-devanagari">
                {s.tatsamaTadbhava.intro}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2.5 px-4 font-devanagari">तत्सम (Sanskrit)</th>
                    <th className="py-2.5 px-4 font-devanagari">तद्भव (Hindi)</th>
                    <th className="py-2.5 px-4">English</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {s.tatsamaTadbhava.pairs.map((pair) => (
                    <tr key={pair.tatsama}>
                      <td className="py-2.5 px-4 font-semibold text-indigo-950 font-devanagari">
                        {pair.tatsama}
                      </td>
                      <td className="py-2.5 px-4 text-slate-800 font-devanagari">
                        {pair.tadbhava}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {pair.english}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 self-start">
            <h2 className="text-base font-bold text-slate-900 font-devanagari border-b border-slate-100 pb-2.5">
              {s.chhandasNote.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-900 font-devanagari leading-relaxed">
              {s.chhandasNote.bodySanskrit}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {s.chhandasNote.bodyEnglish}
            </p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{chapter.classLabel ?? 'Class 9'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-devanagari">{chapter.bookTitleSanskrit ?? 'शारदा'}</span>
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
        <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-xs space-y-2">
          <div className="text-xs font-medium text-amber-300 font-devanagari">
            स्वाध्यायान्मा प्रमदः · Cultural &amp; Heritage Annex
          </div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white">
            24 Tirthankaras &amp; Sacred Tirthas
          </h1>
          <p className="text-xs sm:text-sm text-indigo-100/90 max-w-3xl leading-relaxed">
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
