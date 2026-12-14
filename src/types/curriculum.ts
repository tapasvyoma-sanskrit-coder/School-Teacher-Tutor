export type TranslationLang = 'english' | 'kannada' | 'bengali';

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

export interface ChapterContent {
  id: string;
  chapterNumber: number;
  sanskritNumber: string;
  titleSanskrit: string;
  titleTranslit: string;
  subtitle: string;
  pageRange?: string;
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
}

export interface ChapterSummary {
  id: string;
  chapterNumber: number;
  sanskritNumber: string;
  titleSanskrit: string;
  titleEnglish: string;
  status: 'ready' | 'planned';
  pageRange?: string;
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
