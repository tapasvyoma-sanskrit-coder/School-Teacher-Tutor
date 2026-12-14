import type { ChapterContent } from '../../../../types/curriculum';
import { ch01Sections } from './ch01_sections';
import {
  ch01Glossary,
  ch01Exercises,
  ch01LiteraryHeritageAnnex,
} from './ch01_extras';

export const ch01SatyamShivamSundaram: ChapterContent = {
  id: 'class-9-sharada-ch1',
  chapterNumber: 1,
  sanskritNumber: 'प्रथमः पाठः',
  titleSanskrit: 'सत्यं शिवं सुन्दरं संस्कृतम्',
  titleTranslit: 'Satyam Shivam Sundaram Sanskritam',
  subtitle:
    'The Glory of Sanskrit — National Unity, Moral Refinement, World Peace & Poetic Sweetness by Pt. Vasudeva Shastri Dwivedi',
  pageRange: 'Pages 1–8',
  textbookPdf: {
    url: '/assets/aistudio/ihsh101_5690481b.pdf',
    fileName: 'ihsh101.pdf',
    label: 'Sharada Ch. 1 Textbook PDF (ihsh101.pdf)',
  },
  glossaryTabLabel: 'Glossary',
  glossarySubtitle: 'शब्दार्थ-सङ्ग्रहः (सर्वं शब्देन भासते) — 15 Key Terms from Pages 3–4',
  swadhyayaTabLabel: 'Poet, Panchasheela & Rubric',
  swadhyayaMobileLabel: 'Swadhyaya',
  sections: ch01Sections,
  glossary: ch01Glossary,
  exercises: ch01Exercises,
  literaryHeritageAnnex: ch01LiteraryHeritageAnnex,
};
