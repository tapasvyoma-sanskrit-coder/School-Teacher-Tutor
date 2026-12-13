import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Table as TableIcon,
  BookOpen,
} from 'lucide-react';
import type {
  ChapterContent,
  KarakaTag,
  SentenceItem,
  TranslationLang,
  WordAnalysis,
} from '../types/curriculum';

interface ChapterStudyViewProps {
  chapter: ChapterContent;
  selectedLanguages: TranslationLang[];
  onToggleLanguage: (lang: TranslationLang) => void;
}

type HighlightFilter =
  | 'none'
  | KarakaTag
  | 'has_sandhi'
  | 'has_samasa';

const KARAKA_FILTER_OPTIONS: { value: HighlightFilter; label: string }[] = [
  { value: 'none', label: 'Highlight: None' },
  { value: 'कर्तृकारकम्', label: 'कर्तृकारकम् (प्रथमा — Subject/Agent)' },
  { value: 'कर्मकारकम्', label: 'कर्मकारकम् (द्वितीया — Object)' },
  { value: 'करणकारकम्', label: 'करणकारकम् (तृतीया — Instrument/Means)' },
  { value: 'सम्प्रदानकारकम्', label: 'सम्प्रदानकारकम् (चतुर्थी — Recipient/Purpose)' },
  { value: 'अपादानकारकम्', label: 'अपादानकारकम् (पञ्चमी — Source/Separation)' },
  { value: 'सम्बन्धः', label: 'सम्बन्धः (षष्ठी — Possessive Relation)' },
  { value: 'अधिकरणकारकम्', label: 'अधिकरणकारकम् (सप्तमी — Locus/Time/Place)' },
  { value: 'क्रियापदम्', label: 'क्रियापदम् (Finite Verbs / Participles)' },
  { value: 'has_sandhi', label: 'सन्धिः युक्तपदानि (Words with Sandhi)' },
  { value: 'has_samasa', label: 'समासः युक्तपदानि (Compound Words)' },
];

const LANGUAGE_OPTIONS: { id: TranslationLang; label: string; nativeLabel: string }[] = [
  { id: 'english', label: 'English', nativeLabel: 'English' },
  { id: 'kannada', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ' },
  { id: 'bengali', label: 'Bengali', nativeLabel: 'বাংলা' },
];

function doesWordMatchFilter(word: WordAnalysis, filter: HighlightFilter): boolean {
  if (filter === 'none') return false;
  if (filter === 'has_sandhi') return Boolean(word.sandhi);
  if (filter === 'has_samasa') return Boolean(word.samasa);
  return word.karakaTag === filter;
}

const IllustrationCard: React.FC<{
  src: string;
  alt: string;
  caption: string;
}> = ({ src, alt, caption }) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {!failed ? (
        <div className="aspect-[4/3] max-h-72 w-full bg-slate-100 overflow-hidden">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="h-44 w-full bg-slate-100 flex flex-col items-center justify-center gap-2 p-6 text-slate-500">
          <BookOpen className="w-7 h-7" />
          <span className="text-xs text-center">{alt}</span>
        </div>
      )}
      <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-100 font-devanagari">
        {caption}
      </figcaption>
    </figure>
  );
};

export const ChapterStudyView: React.FC<ChapterStudyViewProps> = ({
  chapter,
  selectedLanguages,
  onToggleLanguage,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('sec-1');
  const [textMode, setTextMode] = useState<'mula' | 'padaccheda'>('mula');
  const [viewMode, setViewMode] = useState<'section' | 'focus'>('section');
  const [highlightFilter, setHighlightFilter] = useState<HighlightFilter>('none');
  const [showIllustrations, setShowIllustrations] = useState<boolean>(true);
  const [expandedTables, setExpandedTables] = useState<Record<number, boolean>>({});

  const allSentences = useMemo(
    () => chapter.sections.flatMap((sec) => sec.sentences),
    [chapter]
  );

  const [selectedSentenceId, setSelectedSentenceId] = useState<number>(
    allSentences[0]?.id ?? 1
  );
  const [selectedWordIndex, setSelectedWordIndex] = useState<number>(0);

  const activeSentence: SentenceItem =
    allSentences.find((s) => s.id === selectedSentenceId) ?? allSentences[0];

  const activeWord: WordAnalysis =
    activeSentence.words[selectedWordIndex] ?? activeSentence.words[0];

  const visibleSections = useMemo(() => {
    if (viewMode === 'focus') {
      const parentSection = chapter.sections.find((sec) =>
        sec.sentences.some((s) => s.id === activeSentence.id)
      );
      return parentSection
        ? [{ ...parentSection, sentences: [activeSentence] }]
        : [];
    }
    if (activeSectionId === 'all') return chapter.sections;
    return chapter.sections.filter((sec) => sec.id === activeSectionId);
  }, [activeSectionId, activeSentence, chapter.sections, viewMode]);

  const handleSelectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    if (sectionId !== 'all') {
      const targetSec = chapter.sections.find((s) => s.id === sectionId);
      if (targetSec && targetSec.sentences[0]) {
        setSelectedSentenceId(targetSec.sentences[0].id);
        setSelectedWordIndex(0);
      }
    }
  };

  const handleSelectWord = (sentenceId: number, wordIdx: number) => {
    setSelectedSentenceId(sentenceId);
    setSelectedWordIndex(wordIdx);
  };

  const handleStepWord = (delta: number) => {
    const nextIdx = selectedWordIndex + delta;
    if (nextIdx >= 0 && nextIdx < activeSentence.words.length) {
      setSelectedWordIndex(nextIdx);
    }
  };

  const handleStepSentence = (delta: number) => {
    const currentPos = allSentences.findIndex((s) => s.id === activeSentence.id);
    const nextPos = currentPos + delta;
    if (nextPos >= 0 && nextPos < allSentences.length) {
      const nextSentence = allSentences[nextPos];
      setSelectedSentenceId(nextSentence.id);
      setSelectedWordIndex(0);
      const sec = chapter.sections.find((sc) =>
        sc.sentences.some((sn) => sn.id === nextSentence.id)
      );
      if (sec) setActiveSectionId(sec.id);
    }
  };

  const toggleSentenceTable = (sentenceId: number) => {
    setExpandedTables((prev) => ({ ...prev, [sentenceId]: !prev[sentenceId] }));
  };

  const currentSentencePos = allSentences.findIndex(
    (s) => s.id === activeSentence.id
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Chapter Context Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>Class 9</span>
          <span aria-hidden="true">·</span>
          <span className="font-devanagari">शारदा (Sharada)</span>
          <span aria-hidden="true">·</span>
          <span className="font-devanagari">{chapter.sanskritNumber}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">{allSentences.length} Sentences</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          <span className="font-devanagari">{chapter.titleSanskrit}</span>{' '}
          <span className="text-slate-500 font-semibold">
            — {chapter.titleTranslit}
          </span>
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {chapter.subtitle}
        </p>
      </div>

      {/* Workspace Control Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Translation Language Multi-Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              Translation Languages:
            </span>
            {LANGUAGE_OPTIONS.map((lang) => {
              const isSelected = selectedLanguages.includes(lang.id);
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onToggleLanguage(lang.id)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? 'bg-indigo-900 border-indigo-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lang.nativeLabel}
                  {lang.id !== 'english' && (
                    <span className="ml-1 opacity-75">({lang.label})</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Reading & View Toggles */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Text segmentation mode"
            >
              <button
                type="button"
                onClick={() => setTextMode('mula')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  textMode === 'mula'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                मूलपाठः (Sandhi)
              </button>
              <button
                type="button"
                onClick={() => setTextMode('padaccheda')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  textMode === 'padaccheda'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                पदच्छेदः (Split)
              </button>
            </div>

            <div
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Reading layout mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('section')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'section'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Section View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('focus')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'focus'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Classroom Focus
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowIllustrations((v) => !v)}
              aria-pressed={showIllustrations}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                showIllustrations
                  ? 'bg-white border-slate-300 text-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{showIllustrations ? 'Pictures: On' : 'Pictures: Off'}</span>
            </button>
          </div>
        </div>

        {/* Section Navigator + Karaka Highlighter */}
        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {chapter.sections.map((sec) => {
              const isActive = viewMode === 'section' && activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setViewMode('section');
                    handleSelectSection(sec.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span className="font-devanagari">{sec.number}</span>
                  <span className="mx-1.5 opacity-50">·</span>
                  <span className="font-devanagari">{sec.titleSanskrit}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setViewMode('section');
                handleSelectSection('all');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'section' && activeSectionId === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All 8 Sections
            </button>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <label
              htmlFor="karaka-highlight"
              className="text-xs font-semibold text-slate-500 whitespace-nowrap"
            >
              Grammar Filter:
            </label>
            <select
              id="karaka-highlight"
              value={highlightFilter}
              onChange={(e) => setHighlightFilter(e.target.value as HighlightFilter)}
              className="px-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {KARAKA_FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Classroom Focus Stepper */}
      {viewMode === 'focus' && (
        <div className="bg-indigo-950 text-white rounded-xl px-5 py-3 flex items-center justify-between gap-4">
          <div className="text-xs sm:text-sm font-medium">
            Classroom Projection Mode · Sentence{' '}
            <span className="font-mono-tabular font-bold">
              {currentSentencePos + 1} / {allSentences.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentSentencePos <= 0}
              onClick={() => handleStepSentence(-1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev Sentence</span>
            </button>
            <button
              type="button"
              disabled={currentSentencePos >= allSentences.length - 1}
              onClick={() => handleStepSentence(1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-indigo-950 hover:bg-indigo-50 disabled:opacity-40 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next Sentence</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Two-Zone Study Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Stage: Narrative Sections & Interactive Sentences */}
        <div className="lg:col-span-7 space-y-8">
          {visibleSections.map((section) => (
            <section key={section.id} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-2 border-b border-slate-200">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-devanagari">
                  {section.number}. {section.titleSanskrit}
                </h2>
                <div className="text-xs text-slate-500">
                  <span>{section.titleEnglish}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{section.pageRange}</span>
                </div>
              </div>

              {showIllustrations && section.illustration && (
                <IllustrationCard
                  src={section.illustration.src}
                  alt={section.illustration.alt}
                  caption={section.illustration.caption}
                />
              )}

              <div className="space-y-4">
                {section.sentences.map((sentence) => {
                  const isSentenceActive = sentence.id === activeSentence.id;
                  const isTableOpen = Boolean(expandedTables[sentence.id]);

                  return (
                    <article
                      key={sentence.id}
                      onClick={() => {
                        if (!isSentenceActive) {
                          setSelectedSentenceId(sentence.id);
                          setSelectedWordIndex(0);
                        }
                      }}
                      className={`bg-white rounded-xl border p-5 sm:p-6 space-y-4 transition-colors ${
                        isSentenceActive
                          ? 'border-indigo-700 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Sentence Metadata Row (Zero-Pill Clean Text) */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono-tabular font-semibold text-slate-700">
                            वाक्यम् {String(sentence.id).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Page {sentence.pageNumber}</span>
                          {sentence.kind === 'shloka' && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-amber-800 font-devanagari">
                                श्लोकः (Verse)
                              </span>
                            </>
                          )}
                          {sentence.kind === 'mantra' && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-indigo-800 font-devanagari">
                                प्राकृतमन्त्रः (Prakrit Mantra)
                              </span>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSentenceTable(sentence.id);
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                            isTableOpen
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-900'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <TableIcon className="w-3.5 h-3.5" />
                          <span>{isTableOpen ? 'Hide Word Table' : 'Word Table'}</span>
                        </button>
                      </div>

                      {/* Primary Sanskrit Text */}
                      <div className="space-y-3">
                        <p
                          className={`font-devanagari leading-relaxed text-slate-900 ${
                            viewMode === 'focus'
                              ? 'text-xl sm:text-2xl font-semibold'
                              : 'text-lg sm:text-xl font-medium'
                          }`}
                        >
                          {textMode === 'mula'
                            ? sentence.sanskrit
                            : sentence.padaccheda}
                        </p>

                        {/* Interactive Clickable Word Tokens */}
                        <div className="pt-1 flex flex-wrap gap-1.5">
                          {sentence.words.map((wordObj, wIdx) => {
                            const isWordSelected =
                              isSentenceActive && selectedWordIndex === wIdx;
                            const isFilterMatch = doesWordMatchFilter(
                              wordObj,
                              highlightFilter
                            );

                            return (
                              <button
                                key={`${sentence.id}-${wIdx}`}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectWord(sentence.id, wIdx);
                                }}
                                className={`px-2.5 py-1 rounded-md text-sm font-devanagari transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                                  isWordSelected
                                    ? 'bg-indigo-900 text-white border-indigo-900 font-semibold'
                                    : isFilterMatch
                                    ? 'bg-amber-50 text-amber-950 border-amber-400 font-semibold'
                                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-indigo-50 hover:border-indigo-300'
                                }`}
                              >
                                {wordObj.word}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selectable Sentence Translations */}
                      <div className="pt-3 border-t border-slate-100 space-y-2.5">
                        {selectedLanguages.includes('english') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5">
                              English
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed">
                              {sentence.translations.english}
                            </p>
                          </div>
                        )}
                        {selectedLanguages.includes('kannada') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5 font-kannada">
                              ಕನ್ನಡ
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed font-kannada">
                              {sentence.translations.kannada}
                            </p>
                          </div>
                        )}
                        {selectedLanguages.includes('bengali') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5 font-bengali">
                              বাংলা
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed font-bengali">
                              {sentence.translations.bengali}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Optional Inline Complete Word-by-Word Grammatical Table */}
                      {isTableOpen && (
                        <div className="pt-3 border-t border-slate-200 overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                                <th className="py-2 px-2.5">पदम्</th>
                                <th className="py-2 px-2.5">अर्थः</th>
                                <th className="py-2 px-2.5">विभक्तिः / कारकम्</th>
                                <th className="py-2 px-2.5">सन्धिः / समासः</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {sentence.words.map((w, idx) => (
                                <tr
                                  key={`${sentence.id}-row-${idx}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectWord(sentence.id, idx);
                                  }}
                                  className="hover:bg-indigo-50/40 cursor-pointer"
                                >
                                  <td className="py-2 px-2.5 font-semibold text-slate-900 font-devanagari whitespace-nowrap">
                                    {w.word}
                                  </td>
                                  <td className="py-2 px-2.5 text-slate-700">
                                    {w.meaning}
                                  </td>
                                  <td className="py-2 px-2.5 text-slate-700 font-devanagari">
                                    {w.vibhaktiKaraka}
                                  </td>
                                  <td className="py-2 px-2.5 text-slate-600 font-devanagari space-y-0.5">
                                    {w.sandhi && (
                                      <div>
                                        <span className="font-semibold">सन्धिः:</span>{' '}
                                        {w.sandhi.split} ({w.sandhi.rule})
                                      </div>
                                    )}
                                    {w.samasa && (
                                      <div>
                                        <span className="font-semibold">समासः:</span>{' '}
                                        {w.samasa.vigraha} — {w.samasa.type}
                                      </div>
                                    )}
                                    {!w.sandhi && !w.samasa && (
                                      <span className="text-slate-400">—</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Right Zone: Sticky Word-by-Word Linguistic & Grammar Inspector */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6 self-start space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {/* Inspector Header */}
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-900">Word Inspector</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  Sentence {activeSentence.id}
                </span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  Word {selectedWordIndex + 1}/{activeSentence.words.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={selectedWordIndex <= 0}
                  onClick={() => handleStepWord(-1)}
                  aria-label="Previous word"
                  className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={selectedWordIndex >= activeSentence.words.length - 1}
                  onClick={() => handleStepWord(1)}
                  aria-label="Next word"
                  className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Word Analysis Details */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="pb-4 border-b border-slate-100 space-y-1.5">
                <div className="text-xs font-semibold text-indigo-800 font-devanagari">
                  {activeWord.karakaTag}
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-devanagari">
                  {activeWord.word}
                </div>
                <div className="text-xs text-slate-500 font-devanagari">
                  मूलशब्दः / धातुः — {activeWord.rootOrDhatu}
                </div>
              </div>

              {/* Word Meaning */}
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  शब्दार्थः (Word Meaning)
                </div>
                <p className="text-base font-semibold text-slate-900">
                  {activeWord.meaning}
                </p>
              </div>

              {/* Vibhakti & Karaka */}
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-xs font-semibold text-slate-500">
                  विभक्तिः कारकञ्च (Vibhakti in Sense of Karaka)
                </div>
                <p className="text-sm font-semibold text-slate-900 font-devanagari leading-relaxed">
                  {activeWord.vibhaktiKaraka}
                </p>
                <p className="text-xs text-slate-600 font-devanagari pt-1 border-t border-slate-200">
                  पदपरिचयः — {activeWord.morphology}
                </p>
              </div>

              {/* Sandhi Breakdown */}
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-500">
                  सन्धिविच्छेदः (Sandhi Splitting)
                </div>
                {activeWord.sandhi ? (
                  <div className="p-3.5 rounded-lg bg-indigo-50/60 border border-indigo-200 space-y-1">
                    <div className="text-sm font-bold text-indigo-950 font-devanagari">
                      {activeWord.sandhi.split}
                    </div>
                    <div className="text-xs text-indigo-900 font-devanagari">
                      नियमः: {activeWord.sandhi.rule}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    सन्धिः नास्ति (No Sandhi combination in this word)
                  </p>
                )}
              </div>

              {/* Samasa Breakdown */}
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-500">
                  समासविग्रहः (Samasa Breakdown)
                </div>
                {activeWord.samasa ? (
                  <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 space-y-1">
                    <div className="text-sm font-bold text-amber-950 font-devanagari">
                      {activeWord.samasa.vigraha}
                    </div>
                    <div className="text-xs text-amber-900 font-devanagari">
                      समासः: {activeWord.samasa.type}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    समासः नास्ति (Not a Samasa compound)
                  </p>
                )}
              </div>
            </div>

            {/* Quick Sentence Word Index */}
            <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
              <div className="text-xs font-semibold text-slate-600">
                All Words in Sentence {activeSentence.id}
              </div>
              <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                {activeSentence.words.map((w, idx) => {
                  const isCurrent = idx === selectedWordIndex;
                  return (
                    <button
                      key={`inspector-list-${activeSentence.id}-${idx}`}
                      type="button"
                      onClick={() => setSelectedWordIndex(idx)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-indigo-900 text-white font-semibold'
                          : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-devanagari text-sm truncate">
                        {w.word}
                      </span>
                      <span
                        className={`font-devanagari shrink-0 ${
                          isCurrent ? 'text-indigo-200' : 'text-slate-500'
                        }`}
                      >
                        {w.karakaTag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
