import type { ChapterSection } from '../../../../types/curriculum';

export const ch01Sections: ChapterSection[] = [
  {
    id: 'sec-1',
    number: '०१',
    titleSanskrit: 'पाठ-प्रस्तावना — संस्कृतस्य वैभवम्',
    titleEnglish: 'Lesson Introduction — The Treasure of Sanskrit',
    pageRange: 'Page 1',
    sentences: [
      {
        id: 1,
        pageNumber: 1,
        kind: 'prose',
        sanskrit: 'संस्कृतं भारतदेशस्य सम्पदस्ति।',
        padaccheda: 'संस्कृतम् | भारतदेशस्य | सम्पदस्ति (सम्पत् + अस्ति) |',
        translations: {
          english: 'Sanskrit is the wealth of the nation of India.',
          hindi: 'संस्कृत भारतदेश की सम्पदा है।',
          telugu: 'సంస్కృతం భారతదేశపు సంపద.',
          kannada: 'ಸಂಸ್ಕೃತವು ಭಾರತದೇಶದ ಸಂಪತ್ತಾಗಿದೆ.',
          bengali: 'সংস্কৃত ভারতবর্ষের সম্পদ।',
        },
        words: [
          {
            word: 'संस्कृतम्',
            rootOrDhatu: 'सम् + √कृ + क्त',
            meaning: 'Sanskrit language (the refined one)',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम् (नपुं.)',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम् (सम् + कृ + क्त, सुट् आगमः)',
          },
          {
            word: 'भारतदेशस्य',
            rootOrDhatu: 'भारतदेश (अकारान्तः पुं.)',
            meaning: 'of the country of India',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • एकवचनम्',
            karakaTag: 'सम्बन्धः',
            morphology: 'पुंलिङ्गम्, षष्ठी एकवचनम्',
            samasa: {
              vigraha: 'भारतः इति देशः (तस्य)',
              type: 'कर्मधारयः समासः',
            },
          },
          {
            word: 'सम्पदस्ति',
            splitDisplay: 'सम्पत् + अस्ति',
            rootOrDhatu: 'सम्पद् (दकारान्तः स्त्री.) + √अस् (लट्)',
            meaning: 'is the wealth / treasure',
            vibhaktiKaraka: 'प्रथमा एकवचनम् + क्रियापदम् (लट् लकारः, प्र.पु. एक.)',
            karakaTag: 'क्रियापदम्',
            morphology: 'सम्पद् (स्त्री. प्र. एक.) + अस्ति (अस् धातुः, लट्, परस्मैपदम्)',
            sandhi: {
              split: 'सम्पत् + अस्ति',
              rule: 'जश्त्वसन्धिः (झलां जशोऽन्ते — त् → द्)',
            },
          },
        ],
      },
      {
        id: 2,
        pageNumber: 1,
        kind: 'prose',
        sanskrit: 'अस्मिन् भारतीयानां ज्ञानवैभवं सञ्चितमस्ति।',
        padaccheda: 'अस्मिन् | भारतीयानाम् | ज्ञानवैभवम् | सञ्चितम् | अस्ति |',
        translations: {
          english: 'In this (language), the glory of knowledge of Indians is stored.',
          hindi: 'इसमें भारतीयों का ज्ञान-वैभव संचित है।',
          telugu: 'దీనిలో భారతీయుల జ్ఞానవైభవం నిక్షిప్తమై ఉంది.',
          kannada: 'ಇದರಲ್ಲಿ ಭಾರತೀಯರ ಜ್ಞಾನವೈಭವವು ಸಂಗ್ರಹಿತವಾಗಿದೆ.',
          bengali: 'এতে ভারতীয়দের জ্ঞানের বৈভব সঞ্চিত আছে।',
        },
        words: [
          {
            word: 'अस्मिन्',
            rootOrDhatu: 'इदम् (सर्वनाम, नपुं.)',
            meaning: 'in this (Sanskrit)',
            vibhaktiKaraka: 'सप्तमी विभक्तिः • एकवचनम्',
            karakaTag: 'अधिकरणकारकम्',
            morphology: 'इदम् सर्वनाम, नपुंसकलिङ्गम्, सप्तमी एकवचनम्',
          },
          {
            word: 'भारतीयानाम्',
            rootOrDhatu: 'भारतीय (भारत + छ)',
            meaning: 'of Indians',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • बहुवचनम्',
            karakaTag: 'सम्बन्धः',
            morphology: 'अकारान्तः पुंलिङ्गः, षष्ठी बहुवचनम्',
          },
          {
            word: 'ज्ञानवैभवम्',
            rootOrDhatu: 'ज्ञानवैभव (नपुं.)',
            meaning: 'glory / treasure of knowledge',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'अकारान्तः नपुंसकलिङ्गः, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'ज्ञानस्य वैभवम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'सञ्चितमस्ति',
            splitDisplay: 'सञ्चितम् + अस्ति',
            rootOrDhatu: 'सम् + √चि + क्त + √अस्',
            meaning: 'is accumulated / stored',
            vibhaktiKaraka: 'प्रथमा एकवचनम् + लट् लकारः',
            karakaTag: 'क्रियापदम्',
            morphology: 'सञ्चितम् (क्त-प्रत्ययान्तः, नपुं. प्र. एक.) + अस्ति (लट्, प्र.पु. एक.)',
          },
        ],
      },
      {
        id: 3,
        pageNumber: 1,
        kind: 'prose',
        sanskrit: 'संस्कृताध्ययनेन मानवः सुसंस्कृतः भवति।',
        padaccheda: 'संस्कृताध्ययनेन | मानवः | सुसंस्कृतः | भवति |',
        translations: {
          english: 'By studying Sanskrit, a human being becomes well-cultured.',
          hindi: 'संस्कृत के अध्ययन से मनुष्य सुसंस्कृत होता है।',
          telugu: 'సంస్కృత అధ్యయనం వలన మానవుడు సుసంస్కృతుడు అవుతాడు.',
          kannada: 'ಸಂಸ್ಕೃತದ ಅಧ್ಯಯನದಿಂದ ಮಾನವನು ಸುಸಂಸ್ಕೃತನಾಗುತ್ತಾನೆ.',
          bengali: 'সংস্কৃত অধ্যয়নের দ্বারা মানুষ সুসংস্কৃত হয়।',
        },
        words: [
          {
            word: 'संस्कृताध्ययनेन',
            rootOrDhatu: 'संस्कृत + अध्ययन (नपुं.)',
            meaning: 'by the study of Sanskrit',
            vibhaktiKaraka: 'तृतीया विभक्तिः • एकवचनम्',
            karakaTag: 'करणकारकम्',
            morphology: 'नपुंसकलिङ्गम्, तृतीया एकवचनम्',
            sandhi: {
              split: 'संस्कृत + अध्ययनेन',
              rule: 'सवर्णदीर्घसन्धिः (अ + अ → आ)',
            },
            samasa: {
              vigraha: 'संस्कृतस्य अध्ययनम् (तेन)',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'मानवः',
            rootOrDhatu: 'मनु + अण् (पुं.)',
            meaning: 'human being / man',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'अकारान्तः पुंलिङ्गः, प्रथमा एकवचनम्',
          },
          {
            word: 'सुसंस्कृतः',
            rootOrDhatu: 'सु + सम् + √कृ + क्त',
            meaning: 'well-refined / cultured',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम् (कर्तृ-विशेषणम्)',
            karakaTag: 'विशेषणम्',
            morphology: 'अकारान्तः पुंलिङ्गः, प्रथमा एकवचनम्',
          },
          {
            word: 'भवति',
            rootOrDhatu: '√भू (सत्तायाम्)',
            meaning: 'becomes',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'परस्मैपदम्, भ्वादिगणः',
          },
        ],
      },
      {
        id: 4,
        pageNumber: 1,
        kind: 'prose',
        sanskrit: 'भारतीयभाषाणां सुचारुरूपेण अध्ययनार्थं संस्कृतं नितराम् अपेक्षितम् अस्ति।',
        padaccheda: 'भारतीयभाषाणाम् | सुचारुरूपेण | अध्ययनार्थम् | संस्कृतम् | नितराम् | अपेक्षितम् | अस्ति |',
        translations: {
          english: 'For the thorough and graceful study of Indian languages, Sanskrit is deeply essential.',
          hindi: 'भारतीय भाषाओं के सुचारु रूप से अध्ययन के लिए संस्कृत अत्यन्त आवश्यक है।',
          telugu: 'భారతీయ భాషలను చక్కగా, సమగ్రంగా అధ్యయనం చేయడానికి సంస్కృతం ఎంతగానో అవసరం.',
          kannada: 'ಭಾರತೀಯ ಭಾಷೆಗಳನ್ನು ಸುಂದರವಾಗಿ ಹಾಗೂ ಸಮರ್ಪಕವಾಗಿ ಅಧ್ಯಯನ ಮಾಡಲು ಸಂಸ್ಕೃತವು ಅತ್ಯಂತ ಅಗತ್ಯವಾಗಿದೆ.',
          bengali: 'ভারতীয় ভাষাগুলির সুন্দর ও সঠিকভাবে অধ্যয়নের জন্য সংস্কৃত একান্তভাবে আবশ্যক।',
        },
        words: [
          {
            word: 'भारतीयभाषाणाम्',
            rootOrDhatu: 'भारतीयभाषा (आकारान्तः स्त्री.)',
            meaning: 'of Indian languages',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • बहुवचनम्',
            karakaTag: 'सम्बन्धः',
            morphology: 'स्त्रीलिङ्गम्, षष्ठी बहुवचनम्',
            samasa: {
              vigraha: 'भारतीयाः भाषाः (तासाम्)',
              type: 'कर्मधारयः समासः',
            },
          },
          {
            word: 'सुचारुरूपेण',
            rootOrDhatu: 'सुचारुरूप (नपुं.)',
            meaning: 'in a graceful / thorough manner',
            vibhaktiKaraka: 'तृतीया विभक्तिः • एकवचनम्',
            karakaTag: 'करणकारकम्',
            morphology: 'नपुंसकलिङ्गम्, तृतीया एकवचनम्',
          },
          {
            word: 'अध्ययनार्थम्',
            rootOrDhatu: 'अधि + √इ + ल्युट् + अर्थम्',
            meaning: 'for the purpose of studying',
            vibhaktiKaraka: 'द्वितीयान्तम् अव्ययम् (तादर्थ्ये)',
            karakaTag: 'सम्प्रदानकारकम्',
            morphology: 'अव्ययीभावसमासः / चतुर्थ्यर्थे अर्थम्-योगः',
            samasa: {
              vigraha: 'अध्ययनाय इदम्',
              type: 'अव्ययीभावः / नित्यसमासः',
            },
          },
          {
            word: 'संस्कृतम्',
            rootOrDhatu: 'सम् + √कृ + क्त',
            meaning: 'Sanskrit',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
          {
            word: 'नितराम्',
            rootOrDhatu: 'नि + तराम् (अव्ययम्)',
            meaning: 'utterly / exceedingly / deeply',
            vibhaktiKaraka: 'अव्ययपदम्',
            karakaTag: 'अव्ययम्',
            morphology: 'अव्ययम् (क्रियाविशेषणम्)',
          },
          {
            word: 'अपेक्षितम्',
            rootOrDhatu: 'अप + √ईक्ष् + क्त',
            meaning: 'required / essential',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम् (विशेषणम्)',
            karakaTag: 'विशेषणम्',
            morphology: 'क्त-प्रत्ययान्तः, नपुं. प्र. एक.',
          },
          {
            word: 'अस्ति',
            rootOrDhatu: '√अस् (अदादिः)',
            meaning: 'is',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'परस्मैपदम्, प्रथमपुरुषः एकवचनम्',
          },
        ],
      },
      {
        id: 5,
        pageNumber: 1,
        kind: 'prose',
        sanskrit: 'संस्कृताध्ययनेन किं किं साधितं भवति इति विषयम् अधिकृत्य कविना सुन्दरं गीतं प्रस्तुतम्।',
        padaccheda: 'संस्कृताध्ययनेन | किम् | किम् | साधितम् | भवति | इति | विषयम् | अधिकृत्य | कविना | सुन्दरम् | गीतम् | प्रस्तुतम् |',
        translations: {
          english: 'Focusing on the theme of all that is accomplished through the study of Sanskrit, a beautiful song has been presented by the poet.',
          hindi: 'संस्कृत के अध्ययन से क्या-क्या सिद्ध होता है—इस विषय को आधार बनाकर कवि द्वारा एक सुन्दर गीत प्रस्तुत किया गया है।',
          telugu: 'సంస్కృత అధ్యయనం ద్వారా ఏమేమి సాధించబడతాయో అనే అంశాన్ని ఆధారంగా చేసుకొని కవి ఒక సుందరమైన గీతాన్ని సమర్పించారు.',
          kannada: 'ಸಂಸ್ಕೃತಾಧ್ಯಯನದಿಂದ ಏನೆಲ್ಲಾ ಸಾಧಿತವಾಗುತ್ತದೆ ಎಂಬ ವಿಷಯವನ್ನು ಆಧರಿಸಿ ಕವಿಯಿಂದ ಸುಂದರವಾದ ಗೀತೆಯು ಪ್ರಸ್ತುತಪಡಿಸಲ್ಪಟ್ಟಿದೆ.',
          bengali: 'সংস্কৃত অধ্যয়নের মাধ্যমে কী কী সাধিত হয়—এই বিষয়টি অবলম্বন করে কবি একটি সুন্দর গান উপস্থাপন করেছেন।',
        },
        words: [
          {
            word: 'संस्कृताध्ययनेन',
            rootOrDhatu: 'संस्कृत + अध्ययन',
            meaning: 'by studying Sanskrit',
            vibhaktiKaraka: 'तृतीया विभक्तिः • एकवचनम्',
            karakaTag: 'करणकारकम्',
            morphology: 'नपुंसकलिङ्गम्, तृतीया एकवचनम्',
          },
          {
            word: 'साधितम्',
            rootOrDhatu: '√साध् + णिच् + क्त',
            meaning: 'accomplished / achieved',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
          {
            word: 'भवति',
            rootOrDhatu: '√भू',
            meaning: 'becomes / happens',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'परस्मैपदम्, लट् एकवचनम्',
          },
          {
            word: 'इति',
            rootOrDhatu: 'इति (अव्ययम्)',
            meaning: 'thus / this (quotation marker)',
            vibhaktiKaraka: 'अव्ययपदम्',
            karakaTag: 'अव्ययम्',
            morphology: 'अव्ययम्',
          },
          {
            word: 'विषयम्',
            rootOrDhatu: 'विषय (पुं.)',
            meaning: 'subject / theme',
            vibhaktiKaraka: 'द्वितीया विभक्तिः • एकवचनम्',
            karakaTag: 'कर्मकारकम्',
            morphology: 'पुंलिङ्गम्, द्वितीया एकवचनम्',
          },
          {
            word: 'अधिकृत्य',
            rootOrDhatu: 'अधि + √कृ + ल्यप्',
            meaning: 'concerning / taking as the subject',
            vibhaktiKaraka: 'ल्यबन्तम् अव्ययम्',
            karakaTag: 'अव्ययम्',
            morphology: 'पूर्वकालिक-कृदन्त-अव्ययम्',
          },
          {
            word: 'कविना',
            rootOrDhatu: 'कवि (इकारान्तः पुं.)',
            meaning: 'by the poet',
            vibhaktiKaraka: 'तृतीया विभक्तिः • एकवचनम् (अनुक्तकर्ता)',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'कर्मवाच्ये तृतीयान्त-कर्ता',
          },
          {
            word: 'सुन्दरम्',
            rootOrDhatu: 'सुन्दर (नपुं.)',
            meaning: 'beautiful',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'गीतम् इत्यस्य विशेषणम्',
          },
          {
            word: 'गीतम्',
            rootOrDhatu: '√गै + क्त (नपुं.)',
            meaning: 'song / poem',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम् (उक्तकर्म)',
            karakaTag: 'कर्मकारकम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
          {
            word: 'प्रस्तुतम्',
            rootOrDhatu: 'प्र + √स्तु + क्त',
            meaning: 'was presented',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम् (क्त-क्रिया)',
            karakaTag: 'क्रियापदम्',
            morphology: 'कर्मवाच्ये क्त-प्रत्ययान्तम्',
          },
        ],
      },
    ],
  },
  {
    id: 'sec-2',
    number: '०२',
    titleSanskrit: 'गीतम् — श्लोकाः १–३',
    titleEnglish: 'The Song — Verses 1–3 (Unity, Refinement & World Peace)',
    pageRange: 'Page 1',
    sentences: [
      {
        id: 6,
        pageNumber: 1,
        kind: 'shloka',
        sanskrit:
          'भारतीयैकतासाधकं संस्कृतम्\nभारतीयत्वसम्पादकं संस्कृतम्।\nज्ञानपुञ्जप्रभादर्शकं संस्कृतम्\nसर्वदानन्दसन्दोहदं संस्कृतम्॥ १ ॥',
        padaccheda:
          'भारतीय-एकता-साधकम् | संस्कृतम् |\nभारतीयत्व-सम्पादकम् | संस्कृतम् |\nज्ञान-पुञ्ज-प्रभा-दर्शकम् | संस्कृतम् |\nसर्वदा | आनन्द-सन्दोहदम् | संस्कृतम् || १ ||',
        translations: {
          english:
            'Sanskrit is the accomplisher of Indian unity; Sanskrit is the bestower of Indianness; Sanskrit is the revealer of the radiance of the mass of knowledge; Sanskrit is ever the giver of streams of bliss.',
          hindi:
            'संस्कृत भारतीय एकता को साधने वाली है; संस्कृत भारतीयत्व को सँवारने वाली है; संस्कृत ज्ञानराशि की प्रभा को दिखाने वाली है; और संस्कृत सदा आनन्दधारा प्रदान करने वाली है।',
          telugu:
            'భారతీయ ఐక్యతను సాధించేది సంస్కృతం; భారతీయత్వాన్ని పెంపొందించేది సంస్కృతం; జ్ఞానరాశి యొక్క ప్రకాశాన్ని చూపేది సంస్కృతం; ఎల్లప్పుడూ ఆనందప్రవాహాన్ని అందించేది సంస్కృతం.',
          kannada:
            'ಭಾರತೀಯ ಏಕತೆಯನ್ನು ಸಾಧಿಸುವುದು ಸಂಸ್ಕೃತ, ಭಾರತೀಯತೆಯನ್ನು ಸಂಪಾದಿಸುವುದು ಸಂಸ್ಕೃತ, ಜ್ಞಾನರಾಶಿಯ ಪ್ರಭೆಯನ್ನು ತೋರಿಸುವುದು ಸಂಸ್ಕೃತ, ಮತ್ತು ಸದಾ ಆನಂದದ ಪರಂಪರೆಯನ್ನು ನೀಡುವುದು ಸಂಸ್ಕೃತವಾಗಿದೆ.',
          bengali:
            'সংস্কৃত ভারতীয় ঐক্যের সাধক, সংস্কৃত ভারতীয়ত্বের সম্পাদক, সংস্কৃত জ্ঞানরাশির দীপ্তি প্রদর্শক, এবং সংস্কৃত সর্বদা আনন্দধারার দাতা।',
        },
        words: [
          {
            word: 'भारतीयैकतासाधकम्',
            rootOrDhatu: 'भारतीय + एकता + साधक',
            meaning: 'accomplisher of Indian unity',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'भारतीय + एकतासाधकम्',
              rule: 'वृद्धिसन्धिः (अ + ए → ऐ)',
            },
            samasa: {
              vigraha: 'भारतीया एकता = भारतीयैकता; तस्याः साधकम्',
              type: 'कर्मधारयगर्भः षष्ठी तत्पुरुषः',
            },
          },
          {
            word: 'भारतीयत्वसम्पादकम्',
            rootOrDhatu: 'भारतीयत्व + सम्पादक',
            meaning: 'cultivator / accomplisher of Indianness',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'भारतीयत्वस्य सम्पादकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'ज्ञानपुञ्जप्रभादर्शकम्',
            rootOrDhatu: 'ज्ञान + पुञ्ज + प्रभा + दर्शक',
            meaning: 'revealer of the radiance of the mass of knowledge',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'ज्ञानस्य पुञ्जः = ज्ञानपुञ्जः; तस्य प्रभा = ज्ञानपुञ्जप्रभा; तस्याः दर्शकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'सर्वदानन्दसन्दोहदम्',
            splitDisplay: 'सर्वदा + आनन्दसन्दोहदम्',
            rootOrDhatu: 'सर्वदा + आनन्द + सन्दोह + √दा',
            meaning: 'ever giving an abundance / cascade of joy',
            vibhaktiKaraka: 'अव्ययम् + प्रथमा एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'सर्वदा (अव्ययम्) + आनन्दसन्दोहदम् (उपपदतत्पुरुषः)',
            sandhi: {
              split: 'सर्वदा + आनन्दसन्दोहदम्',
              rule: 'सवर्णदीर्घसन्धिः (आ + आ → आ)',
            },
            samasa: {
              vigraha: 'आनन्दस्य सन्दोहः तं ददाति इति',
              type: 'उपपद-तत्पुरुषः समासः',
            },
          },
          {
            word: 'संस्कृतम्',
            rootOrDhatu: 'सम् + √कृ + क्त',
            meaning: 'Sanskrit',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
        ],
      },
      {
        id: 7,
        pageNumber: 1,
        kind: 'shloka',
        sanskrit:
          'सर्वमस्तिष्कसंस्कारकं संस्कृतम्\nसर्ववाणीपरिष्कारकं संस्कृतम्।\nसत्पथप्रेरणादायकं संस्कृतम्\nसद्गुणग्रामसन्धायकं संस्कृतम्॥ २ ॥',
        padaccheda:
          'सर्व-मस्तिष्क-संस्कारकम् | संस्कृतम् |\nसर्व-वाणी-परिष्कारकम् | संस्कृतम् |\nसत्-पथ-प्रेरणा-दायकम् | संस्कृतम् |\nसद्-गुण-ग्राम-सन्धायकम् | संस्कृतम् || २ ||',
        translations: {
          english:
            'Sanskrit is the purifier of every mind; Sanskrit is the refiner of all speech; Sanskrit is the inspirer toward the noble path; Sanskrit is the builder of a multitude of virtues.',
          hindi:
            'संस्कृत प्रत्येक मन को संस्कारित करने वाली है; संस्कृत समस्त वाणियों को परिष्कृत करने वाली है; संस्कृत सन्मार्ग की प्रेरणा देने वाली है; और संस्कृत सद्गुणों के समूह को जोड़ने वाली है।',
          telugu:
            'ప్రతి మనస్సునూ సంస్కరించేది సంస్కృతం; సమస్త వాక్కులను పరిష్కరించేది సంస్కృతం; సన్మార్గ ప్రేరణను ఇచ్చేది సంస్కృతం; సద్గుణాల సమూహాన్ని కూర్చేది సంస్కృతం.',
          kannada:
            'ಎಲ್ಲರ ಮನಸ್ಸನ್ನು ಸಂಸ್ಕರಿಸುವುದು ಸಂಸ್ಕೃತ, ಎಲ್ಲ ವಾಣಿಗಳನ್ನು ಪರಿಷ್ಕರಿಸುವುದು ಸಂಸ್ಕೃತ, ಸನ್ಮಾರ್ಗದ ಪ್ರೇರಣೆಯನ್ನು ನೀಡುವುದು ಸಂಸ್ಕೃತ, ಮತ್ತು ಸದ್ಗುಣಗಳ ಸಮೂಹವನ್ನು ಬೆಸೆಯುವುದು ಸಂಸ್ಕೃತವಾಗಿದೆ.',
          bengali:
            'সংস্কৃত সকলের মস্তিষ্ক (মন) সংস্কারকারী, সংস্কৃত সর্ববাণীর পরিষ্কারক, সংস্কৃত সৎপথে প্রেরণাদায়ক এবং সংস্কৃত সদ্‌গুণের সমূহ সংযোজক।',
        },
        words: [
          {
            word: 'सर्वमस्तिष्कसंस्कारकम्',
            rootOrDhatu: 'सर्व + मस्तिष्क + संस्कारक',
            meaning: 'purifier / refiner of every mind',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'सर्वेषां मस्तिष्काणां संस्कारकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'सर्ववाणीपरिष्कारकम्',
            rootOrDhatu: 'सर्व + वाणी + परिष्कारक',
            meaning: 'refiner / purifier of all speech',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'सर्वासां वाणीनां परिष्कारकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'सत्पथप्रेरणादायकम्',
            rootOrDhatu: 'सत्पथ + प्रेरणा + दायक',
            meaning: 'giver of inspiration for the noble path',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'सन् पन्थाः = सत्पथः; तस्मै प्रेरणायाः दायकम्',
              type: 'कर्मधारय-तत्पुरुषः समासः',
            },
          },
          {
            word: 'सद्गुणग्रामसन्धायकम्',
            rootOrDhatu: 'सत् + गुण + ग्राम + सन्धायक',
            meaning: 'assembler / producer of a host of virtues',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'सत् + गुणग्रामसन्धायकम्',
              rule: 'जश्त्वसन्धिः (त् → द्)',
            },
            samasa: {
              vigraha: 'सन्तः गुणाः = सद्गुणाः; तेषां ग्रामः तस्य सन्धायकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
        ],
      },
      {
        id: 8,
        pageNumber: 1,
        kind: 'shloka',
        sanskrit:
          'विश्वबन्धुत्वविस्तारकं संस्कृतम्\nसर्वभूतैकताकारकं संस्कृतम्।\nसर्वतः शान्तिसंस्थापकं संस्कृतम्\nपञ्चशीलप्रतिष्ठापकं संस्कृतम्॥ ३ ॥',
        padaccheda:
          'विश्व-बन्धुत्व-विस्तारकम् | संस्कृतम् |\nसर्व-भूत-एकता-कारकम् | संस्कृतम् |\nसर्वतः | शान्ति-संस्थापकम् | संस्कृतम् |\nपञ्चशील-प्रतिष्ठापकम् | संस्कृतम् || ३ ||',
        translations: {
          english:
            'Sanskrit is the expander of universal brotherhood; Sanskrit is the creator of unity among all beings; Sanskrit is the establisher of peace everywhere; Sanskrit is the founder of the five moral virtues (Panchasheela).',
          hindi:
            'संस्कृत विश्वबन्धुत्व का विस्तार करने वाली है; संस्कृत समस्त प्राणियों में एकता लाने वाली है; संस्कृत सर्वत्र शान्ति की स्थापना करने वाली है; और संस्कृत पञ्चशील की प्रतिष्ठा करने वाली है।',
          telugu:
            'విశ్వబంధుత్వాన్ని విస్తరింపజేసేది సంస్కృతం; సమస్త ప్రాణులలో ఐక్యతను కలిగించేది సంస్కృతం; అంతటా శాంతిని స్థాపించేది సంస్కృతం; పంచశీలాలను ప్రతిష్ఠించేది సంస్కృతం.',
          kannada:
            'ವಿಶ್ವಬಾಂಧವ್ಯವನ್ನು ವಿಸ್ತರಿಸುವುದು ಸಂಸ್ಕೃತ, ಸಕಲ ಜೀವಿಗಳ ಏಕತೆಯನ್ನು ಮೂಡಿಸುವುದು ಸಂಸ್ಕೃತ, ಎಲ್ಲೆಡೆಯೂ ಶಾಂತಿಯನ್ನು ಸ್ಥಾಪಿಸುವುದು ಸಂಸ್ಕೃತ, ಹಾಗೂ ಪಂಚಶೀಲ ತತ್ತ್ವಗಳನ್ನು ಪ್ರತಿಷ್ಠಾಪಿಸುವುದು ಸಂಸ್ಕೃತವಾಗಿದೆ.',
          bengali:
            'সংস্কৃত বিশ্বভ্রাতৃত্বের বিস্তারক, সংস্কৃত সর্বভূতের একতাকারক, সংস্কৃত সর্বত্র শান্তির সংস্থাপক এবং সংস্কৃত পঞ্চশীলের প্রতিষ্ঠাপক।',
        },
        words: [
          {
            word: 'विश्वबन्धुत्वविस्तारकम्',
            rootOrDhatu: 'विश्वबन्धुत्व + विस्तारक',
            meaning: 'expander of universal brotherhood',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'विश्वबन्धुत्वस्य विस्तारकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'सर्वभूतैकताकारकम्',
            rootOrDhatu: 'सर्वभूत + एकता + कारक',
            meaning: 'bringer of unity among all living beings',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'सर्वभूत + एकताकारकम्',
              rule: 'वृद्धिसन्धिः (अ + ए → ऐ)',
            },
            samasa: {
              vigraha: 'सर्वेषां भूतानाम् एकता = सर्वभूतैकता; तस्याः कारकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'सर्वतः',
            rootOrDhatu: 'सर्व + तसिँल् (तस्)',
            meaning: 'everywhere / from all sides',
            vibhaktiKaraka: 'अव्ययपदम् (तसिँल्-प्रत्ययान्तम्)',
            karakaTag: 'अव्ययम्',
            morphology: 'अव्ययम् (सर्व + तस्)',
          },
          {
            word: 'शान्तिसंस्थापकम्',
            rootOrDhatu: 'शान्ति + संस्थापक',
            meaning: 'establisher of peace',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'शान्तेः संस्थापकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'पञ्चशीलप्रतिष्ठापकम्',
            rootOrDhatu: 'पञ्चशील + प्रतिष्ठापक',
            meaning: 'establisher of the five moral virtues (Panchasheela)',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'पञ्चानां शीलानां समाहारः = पञ्चशीलम्; तस्य प्रतिष्ठापकम्',
              type: 'द्विगुगर्भः षष्ठी तत्पुरुषः',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sec-3',
    number: '०३',
    titleSanskrit: 'गीतम् — श्लोकाः ४–६',
    titleEnglish: 'The Song — Verses 4–6 (Sacrifice, Truth & Poetic Glory)',
    pageRange: 'Pages 1–2',
    sentences: [
      {
        id: 9,
        pageNumber: 1,
        kind: 'shloka',
        sanskrit:
          'त्यागसन्तोषसेवाव्रतं संस्कृतम्\nविश्वकल्याणनिष्ठायुतं संस्कृतम्।\nज्ञानविज्ञानसम्मेलनं संस्कृतम्\nभुक्तिमुक्तिद्वयोद्वेलनं संस्कृतम्॥ ४ ॥',
        padaccheda:
          'त्याग-सन्तोष-सेवा-व्रतम् | संस्कृतम् |\nविश्व-कल्याण-निष्ठा-युतम् | संस्कृतम् |\nज्ञान-विज्ञान-सम्मेलनम् | संस्कृतम् |\nभुक्ति-मुक्ति-द्वय-उद्वेलनम् | संस्कृतम् || ४ ||',
        translations: {
          english:
            'Sanskrit embodies the vow of sacrifice, contentment, and service; Sanskrit is endowed with devotion to global welfare; Sanskrit is the confluence of wisdom and science; Sanskrit awakens both worldly prosperity and spiritual liberation.',
          hindi:
            'संस्कृत त्याग, सन्तोष और सेवा-व्रत का प्रतीक है; संस्कृत विश्वकल्याण की निष्ठा से युक्त है; संस्कृत ज्ञान और विज्ञान का सम्मेलन है; तथा संस्कृत भुक्ति (भौतिक समृद्धि) और मुक्ति (मोक्ष) दोनों को जागृत करने वाली है।',
          telugu:
            'త్యాగం, సంతోషం, సేవావ్రత స్వరూపమైనది సంస్కృతం; విశ్వకళ్యాణ నిష్ఠతో కూడినది సంస్కృతం; జ్ఞాన విజ్ఞానాల సమ్మేళనమైనది సంస్కృతం; భుక్తి మరియు ముక్తి రెండింటినీ మేల్కొలిపేది సంస్కృతం.',
          kannada:
            'ತ್ಯಾಗ, ಸಂತೋಷ ಮತ್ತು ಸೇವಾ ವ್ರತವನ್ನು ಸಾರುವುದು ಸಂಸ್ಕೃತ, ವಿಶ್ವಕಲ್ಯಾಣದ ನಿಷ್ಠೆಯಿಂದ ಕೂಡಿರುವುದು ಸಂಸ್ಕೃತ, ಜ್ಞಾನ-ವಿಜ್ಞಾನಗಳ ಸಮ್ಮೇಳನವಾಗಿರುವುದು ಸಂಸ್ಕೃತ, ಹಾಗೂ ಭುಕ್ತಿ ಮತ್ತು ಮುಕ್ತಿಗಳೆರಡನ್ನೂ ಉದ್ದೀಪನಗೊಳಿಸುವುದು ಸಂಸ್ಕೃತವಾಗಿದೆ.',
          bengali:
            'সংস্কৃত ত্যাগ, সন্তোষ ও সেবার ব্রত; সংস্কৃত বিশ্বকল্যাণের নিষ্ঠায় যুক্ত; সংস্কৃত জ্ঞান ও বিজ্ঞানের সম্মিলন; সংস্কৃত ভুক্তি ও মুক্তি উভয়েরই উদ্বেলক (উত্থানকারী)।',
        },
        words: [
          {
            word: 'त्यागसन्तोषसेवाव्रतम्',
            rootOrDhatu: 'त्याग + सन्तोष + सेवा + व्रत',
            meaning: 'embodiment of the vow of sacrifice, contentment, and service',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'त्यागश्च सन्तोषश्च सेवा च एषां व्रतम्',
              type: 'द्वन्द्वगर्भः षष्ठी तत्पुरुषः',
            },
          },
          {
            word: 'विश्वकल्याणनिष्ठायुतम्',
            rootOrDhatu: 'विश्वकल्याण + निष्ठा + युत',
            meaning: 'endowed with commitment to world welfare',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'विश्वस्य कल्याणं तस्मिन् निष्ठया युतम्',
              type: 'तत्पुरुषः समासः',
            },
          },
          {
            word: 'ज्ञानविज्ञानसम्मेलनम्',
            rootOrDhatu: 'ज्ञान + विज्ञान + सम्मेलन',
            meaning: 'confluence / harmonious meeting of knowledge and science',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'ज्ञानं च विज्ञानं च = ज्ञानविज्ञाने; तयोः सम्मेलनम्',
              type: 'द्वन्द्वगर्भः षष्ठी तत्पुरुषः',
            },
          },
          {
            word: 'भुक्तिमुक्तिद्वयोद्वेलनम्',
            rootOrDhatu: 'भुक्ति + मुक्ति + द्वय + उद्वेलन',
            meaning: 'awakener of both worldly enjoyment and spiritual liberation',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'भुक्तिमुक्तिद्वय + उद्वेलनम्',
              rule: 'गुणसन्धिः (अ + उ → ओ)',
            },
            samasa: {
              vigraha: 'भुक्तिश्च मुक्तिश्च तयोः द्वयं तस्य उद्वेलनम्',
              type: 'तत्पुरुषः समासः',
            },
          },
        ],
      },
      {
        id: 10,
        pageNumber: 2,
        kind: 'shloka',
        sanskrit:
          'धर्मकामार्थमोक्षप्रदं संस्कृतम्\nऐहिकामुष्मिकोत्कर्षदं संस्कृतम्।\nकर्मदं ज्ञानदं भक्तिदं संस्कृतम्\nसत्यनिष्ठं शिवं सुन्दरं संस्कृतम्॥ ५ ॥',
        padaccheda:
          'धर्म-काम-अर्थ-मोक्ष-प्रदम् | संस्कृतम् |\nऐहिक-आमुष्मिक-उत्कर्ष-दम् | संस्कृतम् |\nकर्मदम् | ज्ञानदम् | भक्तिदम् | संस्कृतम् |\nसत्य-निष्ठम् | शिवम् | सुन्दरम् | संस्कृतम् || ५ ||',
        translations: {
          english:
            'Sanskrit is the bestower of Dharma, Artha, Kama, and Moksha; Sanskrit gives excellence in both this world and the next; Sanskrit grants righteous action, knowledge, and devotion; Sanskrit is rooted in truth, auspicious, and beautiful.',
          hindi:
            'संस्कृत धर्म, अर्थ, काम और मोक्ष को प्रदान करने वाली है; संस्कृत इस लोक और परलोक दोनों में उत्कर्ष देने वाली है; संस्कृत कर्म, ज्ञान और भक्ति देने वाली है; तथा संस्कृत सत्यनिष्ठ, कल्याणकारी (शिव) और सुन्दर है।',
          telugu:
            'ధర్మ, అర్థ, కామ, మోక్షాలను ప్రసాదించేది సంస్కృతం; ఇహలోక పరలోకాలలో ఉత్కర్షను ఇచ్చేది సంస్కృతం; కర్మను, జ్ఞానాన్ని, భక్తిని అనుగ్రహించేది సంస్కృతం; సత్యనిష్ఠమైనది, శుభకరమైనది (శివం), సుందరమైనది సంస్కృతం.',
          kannada:
            'ಧರ್ಮ, ಅರ್ಥ, ಕಾಮ, ಮೋಕ್ಷಗಳನ್ನು ನೀಡುವುದು ಸಂಸ್ಕೃತ; ಇಹಲೋಕ ಹಾಗೂ ಪರಲೋಕದ ಉತ್ಕರ್ಷವನ್ನು ಕೊಡುವುದು ಸಂಸ್ಕೃತ; ಕರ್ಮ, ಜ್ಞಾನ, ಭಕ್ತಿಗಳನ್ನು ಕರುಣಿಸುವುದು ಸಂಸ್ಕೃತ; ಸತ್ಯನಿಷ್ಠವೂ, ಶಿವವೂ (ಮಂಗಳಕರವೂ), ಸುಂದರವೂ ಆಗಿರುವುದು ಸಂಸ್ಕೃತವಾಗಿದೆ.',
          bengali:
            'সংস্কৃত ধর্ম, অর্থ, কাম ও মোক্ষ প্রদানকারী; সংস্কৃত ইহলোক ও পরলোকের উৎকর্ষদাতা; সংস্কৃত কর্মদায়ক, জ্ঞানদায়ক ও ভক্তিদায়ক; সংস্কৃত সত্যনিষ্ঠ, মঙ্গলময় ও সুন্দর।',
        },
        words: [
          {
            word: 'धर्मकामार्थमोक्षप्रदम्',
            rootOrDhatu: 'धर्म + काम + अर्थ + मोक्ष + प्र + √दा',
            meaning: 'bestower of the four Purusharthas (Dharma, Kama, Artha, Moksha)',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'धर्मकाम + अर्थमोक्षप्रदम्',
              rule: 'सवर्णदीर्घसन्धिः (अ + अ → आ)',
            },
            samasa: {
              vigraha: 'धर्मश्च कामश्च अर्थश्च मोक्षश्च तान् प्रददाति इति',
              type: 'द्वन्द्वगर्भः उपपदतत्पुरुषः',
            },
          },
          {
            word: 'ऐहिकामुष्मिकोत्कर्षदम्',
            rootOrDhatu: 'ऐहिक + आमुष्मिक + उत्कर्ष + √दा',
            meaning: 'giver of excellence in this world and the hereafter',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'ऐहिक + आमुष्मिक + उत्कर्षदम्',
              rule: 'सवर्णदीर्घसन्धिः (अ+आ→आ) + गुणसन्धिः (अ+उ→ओ)',
            },
          },
          {
            word: 'कर्मदम्',
            rootOrDhatu: 'कर्मन् + √दा + कः',
            meaning: 'bestower of righteous action',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'कर्म ददाति इति',
              type: 'उपपद-तत्पुरुषः समासः',
            },
          },
          {
            word: 'भक्तिदम्',
            rootOrDhatu: 'भक्ति + √दा + कः',
            meaning: 'bestower of devotion',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'भक्तिं ददाति इति',
              type: 'उपपद-तत्पुरुषः समासः',
            },
          },
          {
            word: 'सत्यनिष्ठम्',
            rootOrDhatu: 'सत्य + निष्ठा',
            meaning: 'steadfast in truth',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'सत्ये निष्ठा यस्य तत्',
              type: 'सप्तमी तत्पुरुषः / बहुव्रीहिः',
            },
          },
          {
            word: 'शिवम्',
            rootOrDhatu: 'शिव (नपुं.)',
            meaning: 'auspicious / benevolent',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
          {
            word: 'सुन्दरम्',
            rootOrDhatu: 'सुन्दर (नपुं.)',
            meaning: 'beautiful',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
        ],
      },
      {
        id: 11,
        pageNumber: 2,
        kind: 'shloka',
        sanskrit:
          'शब्दलालित्यलीलावनं संस्कृतम्\nचारुमाधुर्यधारागृहं संस्कृतम्।\nविश्वचेतश्चमत्कारकं संस्कृतम्\nपूर्वजानां यशः स्मारकं संस्कृतम्॥ ६ ॥',
        padaccheda:
          'शब्द-लालित्य-लीला-वनम् | संस्कृतम् |\nचारु-माधुर्य-धारा-गृहम् | संस्कृतम् |\nविश्व-चेतः-चमत्कारकम् | संस्कृतम् |\nपूर्वजानाम् | यशः | स्मारकम् | संस्कृतम् || ६ ||',
        translations: {
          english:
            'Sanskrit is a pleasure-grove of graceful words; Sanskrit is a fountain-house of charming sweetness; Sanskrit fills the mind of the entire world with wonder; Sanskrit is the memorial of our ancestors’ glory.',
          hindi:
            'संस्कृत शब्द-लालित्य का क्रीड़ा-उपवन है; संस्कृत मनोहर माधुर्य की धारा का गृह है; संस्कृत समस्त विश्व के चित्त को चमत्कृत करने वाली है; और संस्कृत हमारे पूर्वजों के यश का स्मारक है।',
          telugu:
            'శబ్ద లాలిత్యానికి క్రీడావనమైనది సంస్కృతం; మనోహరమైన మాధుర్య ప్రవాహానికి నిలయమైనది సంస్కృతం; విశ్వమంతటి మనస్సునూ అబ్బురపరిచేది సంస్కృతం; మన పూర్వజుల కీర్తికి స్మారకమైనది సంస్కృతం.',
          kannada:
            'ಶಬ್ದಲಾಲಿತ್ಯದ ಕ್ರೀಡಾವನವಾಗಿರುವುದು ಸಂಸ್ಕೃತ, ಸುಂದರವಾದ ಮಾಧುರ್ಯಧಾರೆಯ ಮನೆಯಾಗಿರುವುದು ಸಂಸ್ಕೃತ, ವಿಶ್ವದ ಮನಸ್ಸನ್ನು ಚಮತ್ಕಾರಗೊಳಿಸುವುದು ಸಂಸ್ಕೃತ, ಹಾಗೂ ಪೂರ್ವಜರ ಯಶಸ್ಸನ್ನು ಸ್ಮರಿಸುವಂತೆ ಮಾಡುವುದು ಸಂಸ್ಕೃತವಾಗಿದೆ.',
          bengali:
            'সংস্কৃত শব্দ-লালিত্যের লীলাকানন, সংস্কৃত মনোহর মাধুর্যধারার আবাস, সংস্কৃত বিশ্ববাসীর চিত্তের চমৎকারকারী এবং সংস্কৃত পূর্বপুরুষদের যশের স্মারক।',
        },
        words: [
          {
            word: 'शब्दलालित्यलीलावनम्',
            rootOrDhatu: 'शब्द + लालित्य + लीला + वन',
            meaning: 'pleasure-garden of the grace of words',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'शब्दानां लालित्यं तस्य लीलावनम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'चारुमाधुर्यधारागृहम्',
            rootOrDhatu: 'चारु + माधुर्य + धारा + गृह',
            meaning: 'fountain-house of charming sweetness',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            samasa: {
              vigraha: 'चारोः माधुर्यस्य धारायाः गृहम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'विश्वचेतश्चमत्कारकम्',
            rootOrDhatu: 'विश्व + चेतस् + चमत्कारक',
            meaning: 'inspiring wonder in the mind of the world',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
            sandhi: {
              split: 'विश्वचेतः + चमत्कारकम्',
              rule: 'श्चुत्व-विसर्गसन्धिः (विसर्जनीयस्य सः → श्)',
            },
            samasa: {
              vigraha: 'विश्वस्य चेतसः चमत्कारकम्',
              type: 'षष्ठी तत्पुरुषः समासः',
            },
          },
          {
            word: 'पूर्वजानाम्',
            rootOrDhatu: 'पूर्वज (पुं.)',
            meaning: 'of ancestors / forefathers',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • बहुवचनम्',
            karakaTag: 'सम्बन्धः',
            morphology: 'अकारान्तः पुंलिङ्गः, षष्ठी बहुवचनम्',
          },
          {
            word: 'यशः',
            rootOrDhatu: 'यशस् (सकारान्तः नपुं.)',
            meaning: 'fame / glory',
            vibhaktiKaraka: 'षष्ठी-अर्थे / समासार्थे सकारान्तम् (यशसः)',
            karakaTag: 'कर्मकारकम्',
            morphology: 'सकारान्तः नपुंसकलिङ्गः',
          },
          {
            word: 'स्मारकम्',
            rootOrDhatu: '√स्मृ + णिच् + ण्वुल्',
            meaning: 'memorial / reminder',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
        ],
      },
    ],
  },
  {
    id: 'sec-4',
    number: '०४',
    titleSanskrit: 'सरलः संस्कृत-भावार्थः (१–६)',
    titleEnglish: 'Simple Sanskrit Prose Meaning of All Six Verses',
    pageRange: 'Page 2',
    sentences: [
      {
        id: 12,
        pageNumber: 2,
        kind: 'prose',
        sanskrit:
          '१. संस्कृतभाषा भारतीयानाम् ऐक्यं साधयति, भारतीयत्वं सम्पादयति, ज्ञानसमूहस्य प्रभां दर्शयति, सर्वदा आनन्दस्य परम्परामेव जनयति च।',
        padaccheda:
          'संस्कृतभाषा | भारतीयानाम् | ऐक्यम् | साधयति | भारतीयत्वम् | सम्पादयति | ज्ञानसमूहस्य | प्रभाम् | दर्शयति | सर्वदा | आनन्दस्य | परम्पराम् | एव | जनयति | च |',
        translations: {
          english:
            '1. The Sanskrit language accomplishes the unity of Indians, fosters Indianness, reveals the radiance of the treasury of knowledge, and always generates an unbroken stream of joy.',
          hindi:
            '१. संस्कृत भाषा भारतीयों की एकता को सिद्ध करती है, भारतीयता को पुष्ट करती है, ज्ञानसमूह की प्रभा को दिखाती है तथा सदा आनन्द की अविरल धारा उत्पन्न करती है।',
          telugu:
            '౧. సంస్కృత భాష భారతీయుల ఐక్యతను సాధిస్తుంది, భారతీయత్వాన్ని పెంపొందిస్తుంది, జ్ఞానసమూహం యొక్క తేజస్సును చూపుతుంది మరియు ఎల్లప్పుడూ ఆనందపరంపరను కలిగిస్తుంది.',
          kannada:
            '೧. ಸಂಸ್ಕೃತ ಭಾಷೆಯು ಭಾರತೀಯರ ಐಕ್ಯವನ್ನು ಸಾಧಿಸುತ್ತದೆ, ಭಾರತೀಯತ್ವವನ್ನು ಸಂಪಾದಿಸುತ್ತದೆ, ಜ್ಞಾನಸಮೂಹದ ಪ್ರಭೆಯನ್ನು ತೋರಿಸುತ್ತದೆ ಮತ್ತು ಸದಾ ಆನಂದದ ಪರಂಪರೆಯನ್ನೇ ಉಂಟುಮಾಡುತ್ತದೆ.',
          bengali:
            '১. সংস্কৃত ভাষা ভারতীয়দের ঐক্য সাধন করে, ভারতীয়ত্ব সম্পাদন করে, জ্ঞানসমূহের দীপ্তি প্রদর্শন করে এবং সর্বদা আনন্দের ধারাই সৃষ্টি করে।',
        },
        words: [
          {
            word: 'संस्कृतभाषा',
            rootOrDhatu: 'संस्कृत + भाषा (स्त्री.)',
            meaning: 'the Sanskrit language',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'आकारान्तः स्त्रीलिङ्गः, प्रथमा एकवचनम्',
          },
          {
            word: 'ऐक्यम्',
            rootOrDhatu: 'एक + ष्यञ् (नपुं.)',
            meaning: 'unity / oneness',
            vibhaktiKaraka: 'द्वितीया विभक्तिः • एकवचनम्',
            karakaTag: 'कर्मकारकम्',
            morphology: 'अकारान्तः नपुंसकलिङ्गः, द्वितीया एकवचनम्',
          },
          {
            word: 'साधयति',
            rootOrDhatu: '√साध् + णिच् (लट्)',
            meaning: 'accomplishes / achieves',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'प्रेरणार्थकः लट् लकारः',
          },
          {
            word: 'प्रभाम्',
            rootOrDhatu: 'प्रभा (स्त्री.)',
            meaning: 'radiance / light',
            vibhaktiKaraka: 'द्वितीया विभक्तिः • एकवचनम्',
            karakaTag: 'कर्मकारकम्',
            morphology: 'आकारान्तः स्त्रीलिङ्गः, द्वितीया एकवचनम्',
          },
          {
            word: 'जनयति',
            rootOrDhatu: '√जन् + णिच् (लट्)',
            meaning: 'produces / generates',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'परस्मैपदम्, लट् एकवचनम्',
          },
        ],
      },
      {
        id: 13,
        pageNumber: 2,
        kind: 'prose',
        sanskrit:
          '२. संस्कृतं सर्वेषां जनानां मानसं शोधयति, वचनानि परिष्करोति, सन्मार्गं दर्शयति, सद्गुणानां समूहमेव उत्पादयति।',
        padaccheda:
          'संस्कृतम् | सर्वेषाम् | जनानाम् | मानसम् | शोधयति | वचनानि | परिष्करोति | सन्मार्गम् | दर्शयति | सद्गुणानाम् | समूहम् | एव | उत्पादयति |',
        translations: {
          english:
            '2. Sanskrit purifies the minds of all people, refines their speech, shows the noble path, and produces a whole host of good virtues.',
          hindi:
            '२. संस्कृत सभी लोगों के मन को शुद्ध करती है, वाणी का परिष्कार करती है, सन्मार्ग दिखाती है और सद्गुणों का समूह उत्पन्न करती है।',
          telugu:
            '౨. సంస్కృతం ప్రజలందరి మనస్సులను శుద్ధి చేస్తుంది, వాక్కును సంస్కరిస్తుంది, సన్మార్గాన్ని చూపుతుంది మరియు సద్గుణాల సమూహాన్ని ఉత్పన్నం చేస్తుంది.',
          kannada:
            '೨. ಸಂಸ್ಕೃತವು ಎಲ್ಲ ಜನರ ಮನಸ್ಸನ್ನು ಶುದ್ಧೀಕರಿಸುತ್ತದೆ, ಮಾತುಗಳನ್ನು ಪರಿಷ್ಕರಿಸುತ್ತದೆ, ಸನ್ಮಾರ್ಗವನ್ನು ತೋರಿಸುತ್ತದೆ ಮತ್ತು ಸದ್ಗುಣಗಳ ಸಮೂಹವನ್ನೇ ಉತ್ಪಾದಿಸುತ್ತದೆ.',
          bengali:
            '২. সংস্কৃত সকল মানুষের মনকে শুদ্ধ করে, কথাবার্তাকে পরিমার্জিত করে, সৎপথ প্রদর্শন করে এবং সদ্‌গুণের সমূহই উৎপন্ন করে।',
        },
        words: [
          {
            word: 'मानसम्',
            rootOrDhatu: 'मनस् + अण् (नपुं.)',
            meaning: 'mind / intellect',
            vibhaktiKaraka: 'द्वितीया विभक्तिः • एकवचनम्',
            karakaTag: 'कर्मकारकम्',
            morphology: 'नपुंसकलिङ्गम्, द्वितीया एकवचनम्',
          },
          {
            word: 'शोधयति',
            rootOrDhatu: '√शुध् + णिच्',
            meaning: 'purifies / cleanses',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'प्रेरणार्थक-धातुः, लट् लकारः',
          },
          {
            word: 'वचनानि',
            rootOrDhatu: 'वचन (नपुं.)',
            meaning: 'words / utterances',
            vibhaktiKaraka: 'द्वितीया विभक्तिः • बहुवचनम्',
            karakaTag: 'कर्मकारकम्',
            morphology: 'नपुंसकलिङ्गम्, द्वितीया बहुवचनम्',
          },
          {
            word: 'परिष्करोति',
            rootOrDhatu: 'परि + √कृ (सुट् आगमः)',
            meaning: 'refines / polishes',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'तनादिगणः, परस्मैपदम्',
          },
          {
            word: 'उत्पादयति',
            rootOrDhatu: 'उद् + √पद् + णिच्',
            meaning: 'generates / produces',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'परस्मैपदम्, लट् एकवचनम्',
          },
        ],
      },
      {
        id: 14,
        pageNumber: 2,
        kind: 'prose',
        sanskrit:
          '३. संस्कृतं विश्वबन्धुत्वं वर्धयति, सर्वेषां प्राणिनामपि ऐक्यं बोधयति, सर्वत्रापि शान्तिं प्रतिष्ठापयति, प्रसिद्धानां पञ्चानां शीलानां रीतिं गमयति।',
        padaccheda:
          'संस्कृतम् | विश्वबन्धुत्वम् | वर्धयति | सर्वेषाम् | प्राणिनाम् | अपि | ऐक्यम् | बोधयति | सर्वत्र | अपि | शान्तिम् | प्रतिष्ठापयति | प्रसिद्धानाम् | पञ्चानाम् | शीलानाम् | रीतिम् | गमयति |',
        translations: {
          english:
            '3. Sanskrit nurtures universal brotherhood, teaches the oneness of all living beings, establishes peace everywhere, and leads people into the way of the well-known five moral disciplines (Panchasheela).',
          hindi:
            '३. संस्कृत विश्वबन्धुत्व को बढ़ाती है, समस्त प्राणियों की एकता का बोध कराती है, सर्वत्र शान्ति स्थापित करती है और प्रसिद्ध पञ्चशील के मार्ग का अनुसरण कराती है।',
          telugu:
            '౩. సంస్కృతం విశ్వబంధుత్వాన్ని పెంపొందిస్తుంది, సమస్త ప్రాణుల ఐక్యతను బోధిస్తుంది, అంతటా శాంతిని నెలకొల్పుతుంది మరియు ప్రసిద్ధమైన పంచశీల మార్గంలో నడిపిస్తుంది.',
          kannada:
            '೩. ಸಂಸ್ಕೃತವು ವಿಶ್ವಬಾಂಧವ್ಯವನ್ನು ಬೆಳೆಸುತ್ತದೆ, ಎಲ್ಲ ಪ್ರಾಣಿಗಳ ಐಕ್ಯವನ್ನೂ ಬೋಧಿಸುತ್ತದೆ, ಎಲ್ಲೆಡೆಯೂ ಶಾಂತಿಯನ್ನು ಪ್ರತಿಷ್ಠಾಪಿಸುತ್ತದೆ ಮತ್ತು ಪ್ರಸಿದ್ಧವಾದ ಪಂಚಶೀಲಗಳ ರೀತಿಯನ್ನು ಅನುಸರಿಸುವಂತೆ ಮಾಡುತ್ತದೆ.',
          bengali:
            '৩. সংস্কৃত বিশ্বভ্রাতৃত্ব বৃদ্ধি করে, সকল প্রাণীরও ঐক্য বোধ করায়, সর্বত্রই শান্তি প্রতিষ্ঠা করে এবং প্রসিদ্ধ পঞ্চশীলের রীতিতে পরিচালনা করে।',
        },
        words: [
          {
            word: 'वर्धयति',
            rootOrDhatu: '√वृध् + णिच्',
            meaning: 'increases / fosters',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'प्रेरणार्थक-लट्, एकवचनम्',
          },
          {
            word: 'प्राणिनामपि',
            splitDisplay: 'प्राणिनाम् + अपि',
            rootOrDhatu: 'प्राणिन् (नकारान्तः पुं.)',
            meaning: 'even of living beings',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • बहुवचनम्',
            karakaTag: 'सम्बन्धः',
            morphology: 'प्राणिनाम् (षष्ठी बहु.) + अपि (अव्ययम्)',
          },
          {
            word: 'बोधयति',
            rootOrDhatu: '√बुध् + णिच्',
            meaning: 'awakens / teaches',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'परस्मैपदम्, लट् एकवचनम्',
          },
          {
            word: 'पञ्चानाम्',
            rootOrDhatu: 'पञ्चन् (संख्यावाचकः)',
            meaning: 'of the five',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • बहुवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नित्यबहुवचनान्त-संख्यापदम्',
          },
          {
            word: 'गमयति',
            rootOrDhatu: '√गम् + णिच्',
            meaning: 'causes to attain / conveys',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'प्रेरणार्थक-धातुः, लट् एकवचनम्',
          },
        ],
      },
      {
        id: 15,
        pageNumber: 2,
        kind: 'prose',
        sanskrit:
          '४. त्यागस्य, हर्षस्य, सेवाबुद्धेश्च व्रतं, प्रपञ्चस्य मङ्गलमेव कर्तव्यम् इति ज्ञानं, विज्ञानञ्च सङ्गमनीयम् इति विचारः, भोगस्य मोक्षस्य च मार्गः च संस्कृतेन लभ्यः।',
        padaccheda:
          'त्यागस्य | हर्षस्य | सेवाबुद्धेः | च | व्रतम् | प्रपञ्चस्य | मङ्गलम् | एव | कर्तव्यम् | इति | ज्ञानम् | विज्ञानम् | च | सङ्गमनीयम् | इति | विचारः | भोगस्य | मोक्षस्य | च | मार्गः | च | संस्कृतेन | लभ्यः |',
        translations: {
          english:
            '4. Through Sanskrit one attains the vow of renunciation, joy, and a spirit of service; the awareness that the welfare of the world alone is our duty; the thought that knowledge and science must be harmonized; and the path of both worldly fulfilment and liberation.',
          hindi:
            '४. संस्कृत के द्वारा त्याग, सन्तोष और सेवा-भाव का व्रत, विश्व का कल्याण ही कर्तव्य है—यह ज्ञान, ज्ञान-विज्ञान का समन्वय करना चाहिए—यह विचार, तथा भोग और मोक्ष दोनों का मार्ग प्राप्त होता है।',
          telugu:
            '౪. సంస్కృతం ద్వారా త్యాగం, సంతోషం, సేవాభావ వ్రతమూ, ప్రపంచ శ్రేయస్సే కర్తవ్యమనే జ్ఞానమూ, జ్ఞాన-విజ్ఞానాలను సమన్వయం చేయాలనే ఆలోచనా, భోగ-మోక్షాల మార్గమూ లభిస్తాయి.',
          kannada:
            '೪. ತ್ಯಾಗ, ಸಂತೋಷ ಮತ್ತು ಸೇವಾಬುದ್ಧಿಯ ವ್ರತವೂ, ಪ್ರಪಂಚದ ಮಂಗಳವನ್ನೇ ಮಾಡಬೇಕು ಎಂಬ ಜ್ಞಾನವೂ, ಜ್ಞಾನ-ವಿಜ್ಞಾನಗಳನ್ನು ಸಮನ್ವಯಗೊಳಿಸಬೇಕು ಎಂಬ ವಿಚಾರವೂ, ಭೋಗ ಹಾಗೂ ಮೋಕ್ಷಗಳ ಮಾರ್ಗವೂ ಸಂಸ್ಕೃತದಿಂದ ಲಭ್ಯವಾಗುತ್ತವೆ.',
          bengali:
            '৪. ত্যাগ, আনন্দ ও সেবাবুদ্ধির ব্রত, জগতের মঙ্গলই কর্তব্য—এই জ্ঞান, বিজ্ঞানকেও যুক্ত করতে হবে—এই বিচার এবং ভোগ ও মোক্ষের পথ সংস্কৃতের মাধ্যমেই লাভ করা যায়।',
        },
        words: [
          {
            word: 'सेवाबुद्धेश्च',
            splitDisplay: 'सेवाबुद्धेः + च',
            rootOrDhatu: 'सेवाबुद्धि (इकारान्तः स्त्री.)',
            meaning: 'and of the spirit of service',
            vibhaktiKaraka: 'षष्ठी विभक्तिः • एकवचनम्',
            karakaTag: 'सम्बन्धः',
            morphology: 'इकारान्तः स्त्रीलिङ्गः, षष्ठी एकवचनम्',
            sandhi: {
              split: 'सेवाबुद्धेः + च',
              rule: 'विसर्गसन्धिः (ः → श्)',
            },
          },
          {
            word: 'कर्तव्यम्',
            rootOrDhatu: '√कृ + तव्यत्',
            meaning: 'ought to be done / duty',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'तव्यत्-कृदन्तः, नपुं. प्र. एक.',
          },
          {
            word: 'सङ्गमनीयम्',
            rootOrDhatu: 'सम् + √गम् + अनीयर्',
            meaning: 'to be brought together / harmonized',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'अनीयर्-प्रत्ययान्तः, नपुं. प्र. एक.',
          },
          {
            word: 'संस्कृतेन',
            rootOrDhatu: 'संस्कृत (नपुं.)',
            meaning: 'through Sanskrit',
            vibhaktiKaraka: 'तृतीया विभक्तिः • एकवचनम्',
            karakaTag: 'करणकारकम्',
            morphology: 'नपुंसकलिङ्गम्, तृतीया एकवचनम्',
          },
          {
            word: 'लभ्यः',
            rootOrDhatu: '√लभ् + यत्',
            meaning: 'attainable / obtainable',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'यत्-कृदन्तः, पुं. प्र. एक.',
          },
        ],
      },
      {
        id: 16,
        pageNumber: 2,
        kind: 'prose',
        sanskrit:
          '५. इहलोके परलोके च संस्कृतेन उत्कर्षः लभ्यते। धर्मस्य, कामानाम्, अर्थस्य, मोक्षस्यापि साधनानि संस्कृतेन लभ्यन्ते। भक्तिम् आचरितुं ज्ञानं प्राप्तुं कर्म कर्तुं च संस्कृतं साधनम्। अतः संस्कृतं सत्यं शिवं सुन्दरं च अस्ति।',
        padaccheda:
          'इहलोके | परलोके | च | संस्कृतेन | उत्कर्षः | लभ्यते | धर्मस्य | कामानाम् | अर्थस्य | मोक्षस्य | अपि | साधनानि | संस्कृतेन | लभ्यन्ते | भक्तिम् | आचरितुम् | ज्ञानम् | प्राप्तुम् | कर्म | कर्तुम् | च | संस्कृतम् | साधनम् | अतः | संस्कृतम् | सत्यम् | शिवम् | सुन्दरम् | च | अस्ति |',
        translations: {
          english:
            '5. Through Sanskrit, elevation is attained both in this world and the next. The means for Dharma, Kama, Artha, and Moksha are obtained through Sanskrit. Sanskrit is the instrument to practice devotion, attain knowledge, and perform noble action. Therefore, Sanskrit is Truth, Auspiciousness, and Beauty.',
          hindi:
            '५. इहलोक और परलोक में संस्कृत से ही उत्कर्ष प्राप्त होता है। धर्म, काम, अर्थ और मोक्ष के साधन भी संस्कृत से ही मिलते हैं। भक्ति का आचरण करने, ज्ञान प्राप्त करने और सत्कर्म करने का साधन संस्कृत ही है। अतः संस्कृत सत्य, शिव और सुन्दर है।',
          telugu:
            '౫. ఇహలోకంలోనూ పరలోకంలోనూ సంస్కృతం వలన ఉత్కర్ష లభిస్తుంది. ధర్మ, కామ, అర్థ, మోక్షాల సాధనాలు కూడా సంస్కృతం ద్వారానే దొరుకుతాయి. భక్తిని ఆచరించడానికి, జ్ఞానాన్ని పొందడానికి మరియు కర్మను చేయడానికి సంస్కృతమే సాధనం. కనుక సంస్కృతం సత్యం, శివం, సుందరం.',
          kannada:
            '೫. ಇಹಲೋಕದಲ್ಲಿಯೂ ಪರಲೋಕದಲ್ಲಿಯೂ ಸಂಸ್ಕೃತದಿಂದ ಉತ್ಕರ್ಷವು ಲಭಿಸುತ್ತದೆ. ಧರ್ಮ, ಕಾಮ, ಅರ್ಥ ಮತ್ತು ಮೋಕ್ಷಗಳ ಸಾಧನಗಳೂ ಸಂಸ್ಕೃತದಿಂದಲೇ ದೊರೆಯುತ್ತವೆ. ಭಕ್ತಿಯನ್ನು ಆಚರಿಸಲು, ಜ್ಞಾನವನ್ನು ಪಡೆಯಲು ಹಾಗೂ ಕರ್ಮವನ್ನು ಮಾಡಲು ಸಂಸ್ಕೃತವೇ ಸಾಧನವಾಗಿದೆ. ಆದ್ದರಿಂದ ಸಂಸ್ಕೃತವು ಸತ್ಯವೂ, ಶಿವವೂ, ಸುಂದರವೂ ಆಗಿದೆ.',
          bengali:
            '৫. ইহলোকে ও পরলোকে সংস্কৃতের দ্বারা উৎকর্ষ লাভ হয়। ধর্ম, কাম, অর্থ ও মোক্ষের সাধনসমূহও সংস্কৃতের দ্বারা লভ্য। ভক্তি আচরণ করতে, জ্ঞান লাভ করতে এবং কর্ম সম্পাদন করতে সংস্কৃতই সাধন। অতএব, সংস্কৃত সত্য, শিব (মঙ্গলময়) এবং সুন্দর।',
        },
        words: [
          {
            word: 'इहलोके',
            rootOrDhatu: 'इहलोक (पुं.)',
            meaning: 'in this world',
            vibhaktiKaraka: 'सप्तमी विभक्तिः • एकवचनम्',
            karakaTag: 'अधिकरणकारकम्',
            morphology: 'पुंलिङ्गम्, सप्तमी एकवचनम्',
          },
          {
            word: 'लभ्यते',
            rootOrDhatu: '√लभ् (कर्मवाच्ये लट्)',
            meaning: 'is obtained',
            vibhaktiKaraka: 'लट् लकारः • प्रथमपुरुषः • एकवचनम्',
            karakaTag: 'क्रियापदम्',
            morphology: 'कर्मवाच्ये आत्मनेपदम्',
          },
          {
            word: 'आचरितुम्',
            rootOrDhatu: 'आ + √चर् + तुमुन्',
            meaning: 'to practice / perform',
            vibhaktiKaraka: 'तुमुन्नन्तम् अव्ययम् (निमित्तार्थे)',
            karakaTag: 'अव्ययम्',
            morphology: 'तुमुन्-कृदन्त-अव्ययम्',
          },
          {
            word: 'प्राप्तुम्',
            rootOrDhatu: 'प्र + √आप् + तुमुन्',
            meaning: 'to attain / obtain',
            vibhaktiKaraka: 'तुमुन्नन्तम् अव्ययम्',
            karakaTag: 'अव्ययम्',
            morphology: 'तुमुन्-कृदन्त-अव्ययम्',
          },
          {
            word: 'कर्तुम्',
            rootOrDhatu: '√कृ + तुमुन्',
            meaning: 'to do / perform',
            vibhaktiKaraka: 'तुमुन्नन्तम् अव्ययम्',
            karakaTag: 'अव्ययम्',
            morphology: 'तुमुन्-कृदन्त-अव्ययम्',
          },
          {
            word: 'अतः',
            rootOrDhatu: 'अतस् (अव्ययम्)',
            meaning: 'therefore / hence',
            vibhaktiKaraka: 'अव्ययपदम्',
            karakaTag: 'अव्ययम्',
            morphology: 'हेतुवाचक-अव्ययम्',
          },
        ],
      },
      {
        id: 17,
        pageNumber: 2,
        kind: 'prose',
        sanskrit:
          '६. ललितपद्यानि संस्कृतवने वृक्षाः इव सन्ति। अन्वेषकस्य संस्कृतं माधुर्यस्य सौन्दर्यस्य शीतलगृहमिव आह्लादकम् अस्ति। संस्कृतस्य श्रवणेन अखिलस्यापि प्रपञ्चस्य जनाः चमत्कारं लभन्ते। अत एव एतादृशं संस्कृतम् अस्माकं भारतीयानां पूर्वजैः सम्पादितस्य कीर्तिराशेः द्योतकम् अस्ति।',
        padaccheda:
          'ललितपद्यानि | संस्कृतवने | वृक्षाः | इव | सन्ति | अन्वेषकस्य | संस्कृतम् | माधुर्यस्य | सौन्दर्यस्य | शीतलगृहम् | इव | आह्लादकम् | अस्ति | संस्कृतस्य | श्रवणेन | अखिलस्य | अपि | प्रपञ्चस्य | जनाः | चमत्कारम् | लभन्ते | अतः | एव | एतादृशम् | संस्कृतम् | अस्माकम् | भारतीयानाम् | पूर्वजैः | सम्पादितस्य | कीर्तिराशेः | द्योतकम् | अस्ति |',
        translations: {
          english:
            '6. Graceful verses stand like trees in the forest of Sanskrit. For a seeker, Sanskrit is as refreshing as a cool pavilion of sweetness and beauty. By listening to Sanskrit, people across the entire world experience wonder. Thus, such Sanskrit is the radiant indicator of the vast renown earned by our Indian ancestors.',
          hindi:
            '६. ललित पद्य संस्कृत-वन में वृक्षों के समान शोभायमान हैं। अन्वेषक के लिए संस्कृत माधुर्य और सौन्दर्य के शीतल गृह के समान आह्लादकारी है। संस्कृत के श्रवण से समग्र विश्व के लोग चमत्कार का अनुभव करते हैं। अतः ऐसी संस्कृत हमारे भारतीय पूर्वजों द्वारा अर्जित कीर्तिराशि की द्योतक है।',
          telugu:
            '౬. లలితమైన పద్యాలు సంస్కృత వనంలో వృక్షాల వలె ఉంటాయి. అన్వేషకులకు సంస్కృతం మాధుర్య, సౌందర్యాలతో కూడిన చల్లని గృహం వలె ఆహ్లాదకరంగా ఉంటుంది. సంస్కృతాన్ని వినడం ద్వారా ప్రపంచమంతటా ప్రజలు అద్భుతాన్ని పొందుతారు. కనుక ఇటువంటి సంస్కృతం మన భారతీయ పూర్వజులు సంపాదించిన కీర్తిరాశికి ద్యోతకం.',
          kannada:
            '೬. ಲಲಿತ ಪದ್ಯಗಳು ಸಂಸ್ಕೃತವನದಲ್ಲಿ ವೃಕ್ಷಗಳಂತಿವೆ. ಅನ್ವೇಷಕರಿಗೆ ಸಂಸ್ಕೃತವು ಮಾಧುರ್ಯ ಮತ್ತು ಸೌಂದರ್ಯಗಳ ಶೀತಲಗೃಹದಂತೆ ಆಹ್ಲಾದಕರವಾಗಿದೆ. ಸಂಸ್ಕೃತದ ಶ್ರವಣದಿಂದ ಇಡೀ ಪ್ರಪಂಚದ ಜನರು ಚಮತ್ಕಾರವನ್ನು ಪಡೆಯುತ್ತಾರೆ. ಆದುದರಿಂದಲೇ ಇಂತಹ ಸಂಸ್ಕೃತವು ನಮ್ಮ ಭಾರತೀಯ ಪೂರ್ವಜರು ಸಂಪಾದಿಸಿದ ಕೀರ್ತಿರಾಶಿಯ ದ್ಯೋತಕವಾಗಿದೆ.',
          bengali:
            '৬. লালিত্যময় পদসমূহ সংস্কৃত-অরণ্যে বৃক্ষের মতো শোভা পায়। অন্বেষকের নিকট সংস্কৃত মাধুর্য ও সৌন্দর্যের শীতল গৃহের মতোই আহ্লাদদায়ক। সংস্কৃত শ্রবণের মাধ্যমে সমগ্র বিশ্বের মানুষ চমৎকারিত্ব অনুভব করে। অতএব এহেন সংস্কৃত আমাদের ভারতীয় পূর্বপুরুষদের দ্বারা অর্জিত কীর্তিরাশির দ্যোতক।',
        },
        words: [
          {
            word: 'ललितपद्यानि',
            rootOrDhatu: 'ललित + पद्य (नपुं.)',
            meaning: 'graceful verses',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • बहुवचनम्',
            karakaTag: 'कर्तृकारकम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा बहुवचनम्',
            samasa: {
              vigraha: 'ललितानि पद्यानि',
              type: 'कर्मधारयः समासः',
            },
          },
          {
            word: 'संस्कृतवने',
            rootOrDhatu: 'संस्कृतवन (नपुं.)',
            meaning: 'in the forest of Sanskrit',
            vibhaktiKaraka: 'सप्तमी विभक्तिः • एकवचनम्',
            karakaTag: 'अधिकरणकारकम्',
            morphology: 'नपुंसकलिङ्गम्, सप्तमी एकवचनम्',
          },
          {
            word: 'इव',
            rootOrDhatu: 'इव (अव्ययम्)',
            meaning: 'like / as if',
            vibhaktiKaraka: 'उपमावाचकम् अव्ययम्',
            karakaTag: 'अव्ययम्',
            morphology: 'अव्ययम्',
          },
          {
            word: 'आह्लादकम्',
            rootOrDhatu: 'आ + √ह्लाद् + ण्वुल्',
            meaning: 'delighting / refreshing',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
          {
            word: 'श्रवणेन',
            rootOrDhatu: '√श्रु + ल्युट् (नपुं.)',
            meaning: 'by hearing / listening',
            vibhaktiKaraka: 'तृतीया विभक्तिः • एकवचनम्',
            karakaTag: 'करणकारकम्',
            morphology: 'नपुंसकलिङ्गम्, तृतीया एकवचनम्',
          },
          {
            word: 'पूर्वजैः',
            rootOrDhatu: 'पूर्वज (पुं.)',
            meaning: 'by ancestors',
            vibhaktiKaraka: 'तृतीया विभक्तिः • बहुवचनम्',
            karakaTag: 'करणकारकम्',
            morphology: 'पुंलिङ्गम्, तृतीया बहुवचनम्',
          },
          {
            word: 'द्योतकम्',
            rootOrDhatu: '√द्युत् + णिच् + ण्वुल्',
            meaning: 'illuminator / indicator',
            vibhaktiKaraka: 'प्रथमा विभक्तिः • एकवचनम्',
            karakaTag: 'विशेषणम्',
            morphology: 'नपुंसकलिङ्गम्, प्रथमा एकवचनम्',
          },
        ],
      },
    ],
  },
];
