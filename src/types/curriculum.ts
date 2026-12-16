export type TranslationLang =
  | 'english'
  | 'hindi'
  | 'telugu'
  | 'kannada'
  | 'bengali';

export type KarakaTag =
  | 'कर्तृकारकम्'
  | 'कर्मकारकम्'
  | 'करणकारकम्'
  | 'सम्प्रदानकारकम्'
  | 'अपादानकारकम्'
  | 'सम्बन्धः'
  | 'अधिकरणकारकम्'
  | 'सम्बोधनम्'
  | 'क्रियापदम्'
  | 'अव्ययम्'
  | 'विशेषणम्';

export interface WordAnalysis {
  word: string;
  splitDisplay?: string;
  rootOrDhatu: string;
  meaning: string;
  vibhaktiKaraka: string;
  karakaTag: KarakaTag;
  morphology: string;
  sandhi?: {
    split: string;
    rule: string;
  };
  samasa?: {
    vigraha: string;
    type: string;
  };
}

export interface SentenceItem {
  id: number;
  pageNumber: number;
  kind?: 'prose' | 'shloka' | 'mantra';
  sanskrit: string;
  padaccheda: string;
  translations: {
    english: string;
    hindi: string;
    telugu: string;
    kannada: string;
    bengali: string;
  };
  words: WordAnalysis[];
}

export type PhoneticDiagramKey =
  | 'sthana-karana'
  | 'prayatna-degrees'
  | 'samvrta-akara'
  | 'flute-analogy'
  | 'varna-classification';

export interface ChapterSection {
  id: string;
  number: string;
  titleSanskrit: string;
  titleEnglish: string;
  pageRange: string;
  illustration?: {
    src: string;
    alt: string;
    caption: string;
  };
  diagramKey?: PhoneticDiagramKey;
  sentences: SentenceItem[];
}

export interface GlossaryEntry {
  word: string;
  grammarTag: string;
  sanskritMeaning: string;
  hindiMeaning: string;
  englishMeaning: string;
}

export interface PrakritNote {
  title: string;
  intro: string;
  dialects: { name: string; description: string }[];
  prakritSanskritPairs: { prakrit: string; sanskrit: string; meaning: string }[];
}

export interface PhoneticsComparisonTable {
  id: string;
  title: string;
  columns: string[];
  rows: string[][];
}

export interface PhoneticsNotes {
  title: string;
  intro: string;
  tables: PhoneticsComparisonTable[];
  footnote?: string;
}

export interface SwadhyayaAnnex {
  title: string;
  subtitle: string;
  pageRange: string;
  sutrasTitle: string;
  sutras: { number: string; sutra: string; meaning: string }[];
  matrixTitle: string;
  matrixSubtitle: string;
  varnaMatrix: {
    sthana: string;
    varnaGroup: string;
    karana: string;
    samvrtaSvara: string;
    vivrtaSvara: string;
    sprshta: string;
    ishatSprshta: string;
    ishadVivrta: string;
  }[];
}

export interface ExerciseGroup {
  id: string;
  number: string;
  titleSanskrit: string;
  titleEnglish: string;
  matchingOptions?: string[];
  items: {
    prompt: string;
    underlineText?: string;
    answer: string;
    note?: string;
  }[];
}

export interface TirthankaraEntry {
  number: number;
  name: string;
  symbol: string;
}

export interface TirthaEntry {
  name: string;
  location: string;
}

export interface TextbookPdfAsset {
  url: string;
  fileName: string;
  label: string;
}

export interface LiteraryHeritageAnnex {
  title: string;
  subtitle: string;
  pageRange: string;
  poetIntro: {
    sectionTitle: string;
    poetName: string;
    bio: string;
    bioEnglish: string;
    notableWorks: { title: string; note: string }[];
  };
  swadhyayaSection: {
    sectionTitle: string;
    panchasheelaTitle: string;
    panchasheelaIntro: string;
    panchasheelaItems: { term: string; meaning: string }[];
    closingShlokasTitle: string;
    closingShlokas: { lines: string[]; translation: string }[];
  };
  activitySection: {
    sectionTitle: string;
    speechCompetitionTitle: string;
    speechInstruction: string;
    rubricScores: string[];
    rubricRows: {
      criterion: string;
      criterionEnglish: string;
      descriptors: string[];
    }[];
    groupDiscussionTitle: string;
    groupDiscussionPrompt: string;
    groupDiscussionEnglish: string;
  };
}

export interface PracticalStudyAnnex {
  title: string;
  subtitle: string;
  pageRange: string;
  conceptSection: {
    sectionTitle: string;
    introSanskrit: string;
    introEnglish: string;
    workedExampleTitle: string;
    workedExampleSteps: string[];
    tableTitle: string;
    tableColumns: string[];
    tableRows: string[][];
    summaryPoints: string[];
    inferenceSanskrit: string;
    inferenceEnglish: string;
    calculationTaskTitle: string;
    calculationPrompt: string;
    calculationAnswer: {
      label: string;
      compoundAmount: string;
      simpleAmount: string;
      difference: string;
    }[];
  };
  swadhyayaSection: {
    sectionTitle: string;
    promptSanskrit: string;
    promptEnglish: string;
    schemesTitle: string;
    schemes: {
      sanskritName: string;
      englishName: string;
      summary: string;
    }[];
  };
  activitiesSection: {
    sectionTitle: string;
    activities: {
      number: string;
      promptSanskrit: string;
      promptEnglish: string;
    }[];
  };
}

export interface SamasaTypeDetail {
  number: string;
  name: string;
  formula: string;
  explanation: string;
  examples: { compound: string; vigraha: string; note?: string }[];
  subtypes?: {
    name: string;
    formula: string;
    explanation: string;
    examples: { compound: string; vigraha: string }[];
  }[];
}

export interface SamasaHeritageAnnex {
  title: string;
  subtitle: string;
  pageRange: string;
  samasaIntro: {
    sectionTitle: string;
    definition: string;
    typesSummary: string[];
    types: SamasaTypeDetail[];
  };
  poetIntro: {
    sectionTitle: string;
    poetName: string;
    bio: string;
    bioEnglish: string;
  };
  bhavaVistara: {
    sectionTitle: string;
    introSanskrit: string;
    introEnglish: string;
    verses: { topic: string; lines: string[]; meaning: string }[];
  };
  tatsamaTadbhava: {
    sectionTitle: string;
    intro: string;
    pairs: { tatsama: string; tadbhava: string; english: string }[];
  };
  chhandasNote: {
    sectionTitle: string;
    bodySanskrit: string;
    bodyEnglish: string;
  };
}

export interface ChapterContent {
  id: string;
  classLabel?: string;
  bookTitleSanskrit?: string;
  bookTitleEnglish?: string;
  chapterNumber: number;
  sanskritNumber: string;
  titleSanskrit: string;
  titleTranslit: string;
  subtitle: string;
  pageRange?: string;
  textbookPdf?: TextbookPdfAsset;
  glossaryTabLabel?: string;
  glossarySubtitle?: string;
  swadhyayaTabLabel?: string;
  swadhyayaMobileLabel?: string;
  sections: ChapterSection[];
  glossary: GlossaryEntry[];
  prakritNote?: PrakritNote;
  phoneticsNotes?: PhoneticsNotes;
  exercises: ExerciseGroup[];
  tirthankaras?: TirthankaraEntry[];
  tirthas?: TirthaEntry[];
  culturalHighlights?: { title: string; body: string }[];
  swadhyayaAnnex?: SwadhyayaAnnex;
  literaryHeritageAnnex?: LiteraryHeritageAnnex;
  practicalAnnex?: PracticalStudyAnnex;
  samasaHeritageAnnex?: SamasaHeritageAnnex;
}

export interface ChapterSummary {
  id: string;
  chapterNumber: number;
  sanskritNumber: string;
  titleSanskrit: string;
  titleEnglish: string;
  status: 'ready' | 'planned';
  pageRange?: string;
  textbookPdf?: TextbookPdfAsset;
}

export interface BookSummary {
  id: string;
  titleSanskrit: string;
  titleEnglish: string;
  board: string;
  description: string;
  status: 'ready' | 'planned';
  chapters: ChapterSummary[];
}

export interface ClassLevel {
  id: string;
  classNumber: number;
  labelSanskrit: string;
  labelEnglish: string;
  books: BookSummary[];
}
