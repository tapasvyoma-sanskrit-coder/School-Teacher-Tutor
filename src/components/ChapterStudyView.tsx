import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Languages,
  Image as ImageIcon,
  Table as TableIcon,
  BookOpen,
  X,
  SlidersHorizontal,
  FileText,
  Download,
} from 'lucide-react';
import type {
  ChapterContent,
  KarakaTag,
  SentenceItem,
  TranslationLang,
  WordAnalysis,
} from '../types/curriculum';
import { PhoneticDiagramCard } from './PhoneticDiagrams';
import { ChapterDropdown } from './ChapterDropdown';

interface ChapterStudyViewProps {
  chapter: ChapterContent;
  selectedLanguages: TranslationLang[];
  onToggleLanguage: (lang: TranslationLang) => void;
  onSetLanguages?: (langs: TranslationLang[]) => void;
  onSelectChapter?: (chapterId: string) => void;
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

const LANGUAGE_OPTIONS: {
  id: TranslationLang;
  label: string;
  nativeLabel: string;
  fontClass?: string;
}[] = [
  { id: 'english', label: 'English', nativeLabel: 'English' },
  { id: 'hindi', label: 'Hindi', nativeLabel: 'हिन्दी', fontClass: 'font-devanagari' },
  { id: 'telugu', label: 'Telugu', nativeLabel: 'తెలుగు', fontClass: 'font-telugu' },
  { id: 'kannada', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', fontClass: 'font-kannada' },
  { id: 'bengali', label: 'Bengali', nativeLabel: 'বাংলা', fontClass: 'font-bengali' },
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
        <div className="aspect-[4/3] max-h-64 sm:max-h-72 w-full bg-slate-100 overflow-hidden">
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

const WordDetailsBody: React.FC<{
  activeWord: WordAnalysis;
  activeSentence: SentenceItem;
  selectedWordIndex: number;
  onSelectWordIndex: (idx: number) => void;
}> = ({ activeWord, activeSentence, selectedWordIndex, onSelectWordIndex }) => (
  <div className="space-y-5">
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

    <div className="space-y-1">
      <div className="text-xs font-semibold text-slate-500">
        शब्दार्थः (Word Meaning)
      </div>
      <p className="text-base font-semibold text-slate-900">
        {activeWord.meaning}
      </p>
    </div>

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

    <div className="pt-4 border-t border-slate-100 space-y-2.5">
      <div className="text-xs font-semibold text-slate-600">
        All Words in Sentence {activeSentence.id}
      </div>
      <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
        {activeSentence.words.map((w, idx) => {
          const isCurrent = idx === selectedWordIndex;
          return (
            <button
              key={`inspector-list-${activeSentence.id}-${idx}`}
              type="button"
              onClick={() => onSelectWordIndex(idx)}
              className={`w-full text-left px-3 py-2.5 min-h-[44px] lg:min-h-0 lg:py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-indigo-900 text-white font-semibold'
                  : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <span className="font-devanagari text-sm truncate">{w.word}</span>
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
);

export const ChapterStudyView: React.FC<ChapterStudyViewProps> = ({
  chapter,
  selectedLanguages,
  onToggleLanguage,
  onSetLanguages,
  onSelectChapter,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(
    chapter.sections[0]?.id ?? 'sec-1'
  );
  const [textMode, setTextMode] = useState<'mula' | 'padaccheda'>('mula');
  const [viewMode, setViewMode] = useState<'section' | 'focus'>('section');
  const [highlightFilter, setHighlightFilter] = useState<HighlightFilter>('none');
  const [showIllustrations, setShowIllustrations] = useState<boolean>(true);
  const [expandedTables, setExpandedTables] = useState<Record<number, boolean>>({});
  const [showMobileOptions, setShowMobileOptions] = useState<boolean>(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState<boolean>(false);
  const [showPdfPreview, setShowPdfPreview] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const allSentences = useMemo(
    () => chapter.sections.flatMap((sec) => sec.sentences),
    [chapter]
  );

  const [selectedSentenceId, setSelectedSentenceId] = useState<number>(
    allSentences[0]?.id ?? 1
  );
  const [selectedWordIndex, setSelectedWordIndex] = useState<number>(0);

  useEffect(() => {
    setActiveSectionId(chapter.sections[0]?.id ?? 'sec-1');
    setSelectedSentenceId(chapter.sections[0]?.sentences[0]?.id ?? 1);
    setSelectedWordIndex(0);
    setExpandedTables({});
    setMobileSheetOpen(false);
    setShowPdfPreview(false);
    setLangMenuOpen(false);
  }, [chapter.id, chapter.sections]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSheetOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileSheetOpen]);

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
    const matched = chapter.sections.filter((sec) => sec.id === activeSectionId);
    return matched.length > 0 ? matched : chapter.sections.slice(0, 1);
  }, [activeSectionId, activeSentence, chapter.sections, viewMode]);

  const handleSelectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const targetSec = chapter.sections.find((s) => s.id === sectionId);
    if (targetSec && targetSec.sentences[0]) {
      setSelectedSentenceId(targetSec.sentences[0].id);
      setSelectedWordIndex(0);
    }
  };

  const handleSelectWord = (
    sentenceId: number,
    wordIdx: number,
    openSheetOnMobile = false
  ) => {
    setSelectedSentenceId(sentenceId);
    setSelectedWordIndex(wordIdx);
    if (openSheetOnMobile && typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6">
      {/* Chapter Context Header & Hero Card */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-600">
            <span className="font-semibold text-indigo-950">
              {chapter.classLabel ?? 'Class 9'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-devanagari">
              {chapter.bookTitleSanskrit ?? 'शारदा'} ({chapter.bookTitleEnglish ?? 'Sharada'})
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-devanagari">{chapter.sanskritNumber}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{allSentences.length} Sentences</span>
          </div>

          {onSelectChapter && (
            <ChapterDropdown
              activeChapterId={chapter.id}
              onSelectChapter={onSelectChapter}
            />
          )}
        </div>

        <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-medium text-amber-300 font-devanagari">
                {chapter.sanskritNumber} · {allSentences.length} Interactive Sentences
              </div>
              <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white text-balance leading-snug">
                <span className="font-devanagari">{chapter.titleSanskrit}</span>{' '}
                <span className="text-indigo-200 font-medium">
                  — {chapter.titleTranslit}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                {chapter.subtitle}
              </p>
            </div>

            {chapter.textbookPdf && (
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPdfPreview((v) => !v)}
                  aria-expanded={showPdfPreview}
                  className={`min-h-[40px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    showPdfPreview
                      ? 'bg-amber-400 border-amber-400 text-slate-950'
                      : 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{showPdfPreview ? 'Hide Textbook PDF' : 'View Textbook PDF'}</span>
                </button>
                <a
                  href={chapter.textbookPdf.url}
                  download={chapter.textbookPdf.fileName}
                  className="min-h-[40px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 bg-white text-indigo-950 hover:bg-amber-50 transition-colors inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Original Textbook PDF Viewer */}
      {showPdfPreview && chapter.textbookPdf && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
            <div className="text-xs font-semibold text-slate-800 truncate">
              {chapter.textbookPdf.label}
            </div>
            <button
              type="button"
              onClick={() => setShowPdfPreview(false)}
              className="min-h-[36px] px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>
          <iframe
            src={chapter.textbookPdf.url}
            title={chapter.textbookPdf.label}
            className="w-full h-[65vh] min-h-[420px] bg-slate-100"
          />
        </div>
      )}

      {/* Workspace Control Bar */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-3.5 sm:p-4 space-y-3.5 sm:space-y-4 shadow-xs">
        {/* Top Row: Languages + Mobile Study Options Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2" ref={langMenuRef}>
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              Translation Language:
            </span>
            <div className="relative w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[36px] px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors inline-flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Languages className="w-3.5 h-3.5 text-indigo-800 shrink-0" />
                  <span className="truncate">
                    {selectedLanguages.length === 1 &&
                    selectedLanguages[0] === 'english'
                      ? 'English (Default)'
                      : LANGUAGE_OPTIONS.filter((o) =>
                          selectedLanguages.includes(o.id)
                        )
                          .map((o) => o.label)
                          .join(', ')}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Select translation languages"
                  className="absolute left-0 mt-1.5 w-full sm:w-64 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1.5"
                >
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Select Languages to Display
                  </div>
                  {LANGUAGE_OPTIONS.map((lang) => {
                    const isSelected = selectedLanguages.includes(lang.id);
                    const isOnlySelected =
                      isSelected && selectedLanguages.length === 1;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        disabled={isOnlySelected}
                        onClick={() => onToggleLanguage(lang.id)}
                        className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors ${
                          isOnlySelected
                            ? 'text-indigo-950 bg-indigo-50/70 cursor-default'
                            : 'text-slate-800 hover:bg-slate-50 cursor-pointer'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-indigo-900 border-indigo-900 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                          <span className={`font-medium truncate ${lang.fontClass ?? ''}`}>
                            {lang.nativeLabel}
                          </span>
                          {lang.id !== 'english' && (
                            <span className="text-slate-500">({lang.label})</span>
                          )}
                          {lang.id === 'english' && (
                            <span className="text-[11px] text-indigo-700 font-medium">
                              Default
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                  {onSetLanguages && (
                    <div className="mt-1 pt-1.5 px-3 pb-1 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSetLanguages(['english']);
                          setLangMenuOpen(false);
                        }}
                        className="text-[11px] font-semibold text-slate-600 hover:text-indigo-900 cursor-pointer"
                      >
                        English Only
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSetLanguages([
                            'english',
                            'hindi',
                            'telugu',
                            'kannada',
                            'bengali',
                          ]);
                          setLangMenuOpen(false);
                        }}
                        className="text-[11px] font-semibold text-indigo-800 hover:text-indigo-950 cursor-pointer"
                      >
                        Select All 5
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMobileOptions((v) => !v)}
            className="sm:hidden w-full min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 flex items-center justify-between cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-slate-600" />
              <span>Reading Mode, Pictures & Karaka Filter</span>
            </span>
            <span className="text-indigo-800">
              {showMobileOptions ? 'Hide' : 'Show'}
            </span>
          </button>

          {/* Desktop & Expanded Mobile Reading Toggles */}
          <div
            className={`${
              showMobileOptions ? 'flex' : 'hidden sm:flex'
            } flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3`}
          >
            <div
              className="grid grid-cols-2 sm:flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Text segmentation mode"
            >
              <button
                type="button"
                onClick={() => setTextMode('mula')}
                className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  textMode === 'padaccheda'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                पदच्छेदः (Split)
              </button>
            </div>

            <div
              className="grid grid-cols-2 sm:flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Reading layout mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('section')}
                className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'focus'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Focus Mode
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowIllustrations((v) => !v)}
              aria-pressed={showIllustrations}
              className={`px-3 py-2 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-lg text-xs font-medium border transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Sub-chapter / Part Dropdown + Karaka Highlighter */}
        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
            <label
              htmlFor="section-select"
              className="text-xs font-semibold text-slate-500 whitespace-nowrap font-devanagari shrink-0"
            >
              उपपाठः / भागः (Part {chapter.sections.findIndex((s) => s.id === activeSectionId) + 1}/{chapter.sections.length}):
            </label>
            <select
              id="section-select"
              value={activeSectionId}
              onChange={(e) => {
                setViewMode('section');
                handleSelectSection(e.target.value);
              }}
              className="w-full lg:max-w-md min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-devanagari focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
            >
              {chapter.sections.map((sec) => (
                <option key={sec.id} value={sec.id}>
                  {sec.number}. {sec.titleSanskrit} ({sec.pageRange})
                </option>
              ))}
            </select>
          </div>

          <div
            className={`${
              showMobileOptions ? 'flex' : 'hidden sm:flex'
            } flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 shrink-0`}
          >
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
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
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
        <div className="bg-indigo-950 text-white rounded-xl p-4 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm font-medium">
            Classroom Focus · Sentence{' '}
            <span className="font-mono-tabular font-bold">
              {currentSentencePos + 1} / {allSentences.length}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <button
              type="button"
              disabled={currentSentencePos <= 0}
              onClick={() => handleStepSentence(-1)}
              className="px-3 py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Sentence</span>
            </button>
            <button
              type="button"
              disabled={currentSentencePos >= allSentences.length - 1}
              onClick={() => handleStepSentence(1)}
              className="px-3 py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded-lg text-xs font-semibold bg-white text-indigo-950 hover:bg-indigo-50 disabled:opacity-40 transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next Sentence</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Two-Zone Study Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Stage: Narrative Sections & Interactive Sentences */}
        <div className="lg:col-span-7 space-y-8">
          {visibleSections.map((section) => (
            <section key={section.id} className="space-y-4 sm:space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-2 border-b border-slate-200">
                <h2 className="text-base sm:text-xl font-bold text-slate-900 font-devanagari">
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

              {showIllustrations && section.diagramKey && (
                <PhoneticDiagramCard diagramKey={section.diagramKey} />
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
                      className={`bg-white rounded-2xl border p-4 sm:p-6 space-y-4 transition-all ${
                        isSentenceActive
                          ? 'border-indigo-700 ring-1 ring-indigo-700/15 shadow-sm'
                          : 'border-stone-200/90 hover:border-stone-300'
                      }`}
                    >
                      {/* Sentence Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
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
                                प्राकृतमन्त्रः (Prakrit)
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
                          className={`px-3 py-1.5 min-h-[40px] sm:min-h-0 sm:px-2.5 sm:py-1 rounded-md text-xs font-medium border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                            isTableOpen
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-900'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <TableIcon className="w-3.5 h-3.5" />
                          <span>{isTableOpen ? 'Hide Table' : 'Word Table'}</span>
                        </button>
                      </div>

                      {/* Primary Sanskrit Text */}
                      <div className="space-y-3">
                        <p
                          className={`font-devanagari leading-relaxed text-slate-900 ${
                            viewMode === 'focus'
                              ? 'text-xl sm:text-2xl font-semibold'
                              : 'text-base sm:text-xl font-medium'
                          }`}
                        >
                          {textMode === 'mula'
                            ? sentence.sanskrit
                            : sentence.padaccheda}
                        </p>

                        <div className="space-y-1.5">
                          <div className="lg:hidden text-[11px] font-medium text-slate-400">
                            Tap any word for Karaka, Sandhi & Samasa details
                          </div>
                          {/* Interactive Clickable Word Tokens */}
                          <div className="flex flex-wrap gap-2 sm:gap-1.5">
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
                                    handleSelectWord(sentence.id, wIdx, true);
                                  }}
                                  className={`px-3 py-2 min-h-[40px] sm:min-h-0 sm:px-2.5 sm:py-1 rounded-md text-sm font-devanagari transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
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
                      </div>

                      {/* Selectable Sentence Translations */}
                      <div className="pt-3 border-t border-slate-100 space-y-2.5">
                        {selectedLanguages.includes('english') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5">
                              English
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed">
                              {sentence.translations.english}
                            </p>
                          </div>
                        )}
                        {selectedLanguages.includes('hindi') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5 font-devanagari">
                              हिन्दी (Hindi)
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed font-devanagari">
                              {sentence.translations.hindi}
                            </p>
                          </div>
                        )}
                        {selectedLanguages.includes('telugu') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5 font-telugu">
                              తెలుగు (Telugu)
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed font-telugu">
                              {sentence.translations.telugu}
                            </p>
                          </div>
                        )}
                        {selectedLanguages.includes('kannada') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5 font-kannada">
                              ಕನ್ನಡ (Kannada)
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed font-kannada">
                              {sentence.translations.kannada}
                            </p>
                          </div>
                        )}
                        {selectedLanguages.includes('bengali') && (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-3 text-sm">
                            <span className="sm:col-span-2 text-xs font-semibold text-slate-500 pt-0.5 font-bengali">
                              বাংলা (Bengali)
                            </span>
                            <p className="sm:col-span-10 text-slate-700 leading-relaxed font-bengali">
                              {sentence.translations.bengali}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Optional Inline Complete Word-by-Word Breakdown */}
                      {isTableOpen && (
                        <div className="pt-3 border-t border-slate-200">
                          {/* Mobile Stacked Cards */}
                          <div className="sm:hidden divide-y divide-slate-100">
                            {sentence.words.map((w, idx) => (
                              <button
                                key={`${sentence.id}-mcard-${idx}`}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectWord(sentence.id, idx, true);
                                }}
                                className="w-full text-left py-3 space-y-1 cursor-pointer"
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-base font-bold text-slate-900 font-devanagari">
                                    {w.word}
                                  </span>
                                  <span className="text-xs font-medium text-indigo-800 font-devanagari shrink-0">
                                    {w.karakaTag}
                                  </span>
                                </div>
                                <div className="text-xs font-medium text-slate-800">
                                  {w.meaning}
                                </div>
                                <div className="text-xs text-slate-600 font-devanagari">
                                  {w.vibhaktiKaraka}
                                </div>
                                {w.sandhi && (
                                  <div className="text-xs text-indigo-900 font-devanagari">
                                    सन्धिः: {w.sandhi.split} ({w.sandhi.rule})
                                  </div>
                                )}
                                {w.samasa && (
                                  <div className="text-xs text-amber-900 font-devanagari">
                                    समासः: {w.samasa.vigraha} — {w.samasa.type}
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>

                          {/* Desktop 4-Column Table */}
                          <div className="hidden sm:block overflow-x-auto">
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
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Desktop Right Zone: Sticky Word-by-Word Linguistic & Grammar Inspector */}
        <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-6 self-start">
          <div className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-amber-50/50 border-b border-stone-200 flex items-center justify-between gap-3">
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

            <div className="p-5 sm:p-6">
              <WordDetailsBody
                activeWord={activeWord}
                activeSentence={activeSentence}
                selectedWordIndex={selectedWordIndex}
                onSelectWordIndex={setSelectedWordIndex}
              />
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Sheet Word Inspector (Shown on tap < lg) */}
      {mobileSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Word grammatical inspector"
        >
          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileSheetOpen(false)}
          />
          <div className="relative bg-white rounded-t-3xl border-t border-slate-200 max-h-[85vh] flex flex-col shadow-2xl">
            <div className="pt-3 pb-2 px-4 flex flex-col items-center border-b border-slate-100 shrink-0">
              <div className="w-10 h-1.5 bg-slate-300 rounded-full mb-2.5" />
              <div className="w-full flex items-center justify-between gap-2">
                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Word Analysis</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono-tabular">
                    Sentence {activeSentence.id} ({selectedWordIndex + 1}/
                    {activeSentence.words.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close word inspector"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              <WordDetailsBody
                activeWord={activeWord}
                activeSentence={activeSentence}
                selectedWordIndex={selectedWordIndex}
                onSelectWordIndex={setSelectedWordIndex}
              />
            </div>

            {/* Thumb-Zone Navigation Footer */}
            <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-3 shrink-0">
              <button
                type="button"
                disabled={selectedWordIndex <= 0}
                onClick={() => handleStepWord(-1)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Word</span>
              </button>
              <button
                type="button"
                disabled={selectedWordIndex >= activeSentence.words.length - 1}
                onClick={() => handleStepWord(1)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-indigo-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Next Word</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
