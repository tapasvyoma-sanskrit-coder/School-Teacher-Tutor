import type { ChapterContent } from '../../../../types/curriculum';
import { ch11Sections1To3 } from './ch11_sections_1_to_3';
import { ch11Sections4To6 } from './ch11_sections_4_to_6';
import {
  ch11Glossary,
  ch11PhoneticsNotes,
  ch11Exercises,
  ch11SwadhyayaAnnex,
} from './ch11_extras';

export const ch11Varnochcharana2: ChapterContent = {
  id: 'class-9-sharada-ch11',
  chapterNumber: 11,
  sanskritNumber: 'एकादशः पाठः',
  titleSanskrit: 'वर्णोच्चारण-शिक्षा २',
  titleTranslit: 'Varnochcharana-Shiksha II',
  subtitle:
    'Five Internal Articulatory Efforts (Abhyantara Prayatna), Short Vowel "a" (Samvrta), Flute Analogy, Alphabet Classification & Paniniya-Shiksha Sutras',
  pageRange: 'Pages 145–160',
  textbookPdf: {
    url: '/assets/aistudio/ihsh111_16688701.pdf',
    fileName: 'ihsh111.pdf',
    label: 'Sharada Ch. 11 Textbook PDF (ihsh111.pdf)',
  },
  glossaryTabLabel: 'Glossary & Varna Tables',
  glossarySubtitle:
    'Complete 13-word vocabulary list (p. 153) with grammatical identification, Sanskrit synonyms, Hindi glosses, and English meanings, followed by the Varna classification & comparison tables (pp. 150–152).',
  swadhyayaTabLabel: 'Paniniya Sutras',
  swadhyayaMobileLabel: 'Sutras',
  sections: [...ch11Sections1To3, ...ch11Sections4To6],
  glossary: ch11Glossary,
  phoneticsNotes: ch11PhoneticsNotes,
  exercises: ch11Exercises,
  swadhyayaAnnex: ch11SwadhyayaAnnex,
};
