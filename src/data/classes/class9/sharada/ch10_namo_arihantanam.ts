import type { ChapterContent } from '../../../../types/curriculum';
import { ch10Sections1To4 } from './ch10_sections_1_to_4';
import { ch10Sections5To8 } from './ch10_sections_5_to_8';
import {
  ch10Glossary,
  ch10PrakritNote,
  ch10Exercises,
  ch10Tirthankaras,
  ch10Tirthas,
} from './ch10_extras';

export const ch10NamoArihantanam: ChapterContent = {
  id: 'class-9-sharada-ch10',
  chapterNumber: 10,
  sanskritNumber: 'दशमः पाठः',
  titleSanskrit: 'णमो अरिहन्ताणम्',
  titleTranslit: 'Namo Arihantanam',
  subtitle: 'Life of Emperor Rishabhadeva (Adinatha), Origin of Brahmi Script, Prakrit Navakara Mantra & Jain Heritage',
  pageRange: 'Pages 127–144',
  textbookPdf: {
    url: '/assets/aistudio/ihsh110.pdf',
    fileName: 'ihsh110.pdf',
    label: 'Sharada Ch. 10 Textbook PDF (ihsh110.pdf)',
  },
  sections: [...ch10Sections1To4, ...ch10Sections5To8],
  glossary: ch10Glossary,
  prakritNote: ch10PrakritNote,
  exercises: ch10Exercises,
  tirthankaras: ch10Tirthankaras,
  tirthas: ch10Tirthas,
  culturalHighlights: [
    {
      title: 'First Tirthankara Rishabhadeva (आदिनाथः)',
      body: 'Also known as Adinatha, Rishabhadeva taught humanity the foundational arts of agriculture, weaving, pottery, and civic governance before renouncing his vast kingdom to attain Kevalajnana beneath the Akshayavata at Prayaga.',
    },
    {
      title: 'Twenty-fourth Tirthankara Mahavira (महावीरः)',
      body: 'Born in Kundagrama (Vaishali) as Vardhamana, Mahavira revitalized the four-fold Jain Sangha and spread the universal principles of Ahimsa, Anekantavada, and Aparigraha across the subcontinent.',
    },
  ],
};
