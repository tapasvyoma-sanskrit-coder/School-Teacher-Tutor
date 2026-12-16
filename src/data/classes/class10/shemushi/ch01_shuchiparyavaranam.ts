import type { ChapterContent } from '../../../../types/curriculum';
import { ch01ShemushiSections } from './ch01_sections';
import {
  ch01ShemushiGlossary,
  ch01ShemushiExercises,
  ch01ShemushiSamasaAnnex,
} from './ch01_extras';

export const ch01Shuchiparyavaranam: ChapterContent = {
  id: 'class-10-shemushi-ch1',
  classLabel: 'Class 10',
  bookTitleSanskrit: 'शेमुषी (द्वितीयो भागः)',
  bookTitleEnglish: 'Shemushi Part II',
  chapterNumber: 1,
  sanskritNumber: 'प्रथमः पाठः',
  titleSanskrit: 'शुचिपर्यावरणम्',
  titleTranslit: 'Shuchiparyavaranam — Pure Environment',
  subtitle:
    'Vedic Mangalam (Yajurveda & Rigveda), Modern Environmental Poetry by Prof. Haridatta Sharma ("Lasallatika"), Full Samasa Guide & Panchamahabhuta Verses',
  pageRange: 'Pages 1–12',
  textbookPdf: {
    url: '/assets/aistudio/jhsk101_0f4b6250.pdf',
    fileName: 'jhsk101.pdf',
    label: 'Shemushi Part II Ch. 1 Textbook PDF (jhsk101.pdf)',
  },
  glossaryTabLabel: 'Glossary & Words',
  glossarySubtitle:
    'शब्दार्थाः (Pages 5–6) — All 35 textbook vocabulary terms with grammatical identification, Sanskrit synonyms, Hindi glosses, and English meanings.',
  swadhyayaTabLabel: 'Samasa & Heritage',
  swadhyayaMobileLabel: 'Samasa',
  sections: ch01ShemushiSections,
  glossary: ch01ShemushiGlossary,
  exercises: ch01ShemushiExercises,
  samasaHeritageAnnex: ch01ShemushiSamasaAnnex,
};
