import type { ChapterContent } from '../../../../types/curriculum';
import { ch02Sections } from './ch02_sections';
import {
  ch02Glossary,
  ch02PhoneticsNotes,
  ch02Exercises,
  ch02PracticalAnnex,
} from './ch02_extras';

export const ch02SukhasyaMulam: ChapterContent = {
  id: 'class-9-sharada-ch2',
  chapterNumber: 2,
  sanskritNumber: 'द्वितीयः पाठः',
  titleSanskrit: 'सुखस्य मूलं धर्मः धर्मस्य मूलम् अर्थः',
  titleTranslit: 'Sukhasya Mulam Dharmah Dharmasya Mulam Arthah',
  subtitle:
    'Financial Literacy, Ethical Earning, Mindful Spending, Compound Interest & Savings Schemes from Kautilya, Manu, and Chanakya Niti',
  pageRange: 'Pages 9–21',
  textbookPdf: {
    url: '/assets/aistudio/ihsh102_532705dc.pdf',
    fileName: 'ihsh102.pdf',
    label: 'Sharada Ch. 2 Textbook PDF (ihsh102.pdf)',
  },
  glossaryTabLabel: 'Glossary & Schemes',
  glossarySubtitle:
    'शब्दार्थ-सङ्ग्रहः (सर्वं शब्देन भासते) — All 43 Vocabulary Entries (Pages 13–16), Atmanepada Verb Table & Government Savings Schemes',
  swadhyayaTabLabel: 'Compound Interest & Swadhyaya',
  swadhyayaMobileLabel: 'Swadhyaya',
  sections: ch02Sections,
  glossary: ch02Glossary,
  phoneticsNotes: ch02PhoneticsNotes,
  exercises: ch02Exercises,
  practicalAnnex: ch02PracticalAnnex,
};
