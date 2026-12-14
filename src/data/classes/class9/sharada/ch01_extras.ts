import type {
  GlossaryEntry,
  ExerciseGroup,
  LiteraryHeritageAnnex,
} from '../../../../types/curriculum';

export const ch01Glossary: GlossaryEntry[] = [
  {
    word: 'आमुष्मिकम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'परलोकस्य',
    hindiMeaning: 'परलोक का',
    englishMeaning: 'Of the other world',
  },
  {
    word: 'उत्कर्षदम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'उत्कर्षं ददाति इति',
    hindiMeaning: 'उन्नति को देने वाली',
    englishMeaning: 'Bestower of excellence',
  },
  {
    word: 'उद्वेलनम्',
    grammarTag: 'उद् + √वेल् + ल्युट्, नपुं.प्र.ए.व.',
    sanskritMeaning: 'उदयकृत्',
    hindiMeaning: 'उत्थान करने वाला',
    englishMeaning: 'Awakene (Awakener)',
  },
  {
    word: 'ऐहिकम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'इह लोके भवम्, संसारस्य',
    hindiMeaning: 'संसार का',
    englishMeaning: 'Of this world',
  },
  {
    word: 'कर्मदम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'कर्म ददाति इति',
    hindiMeaning: 'पुरुषार्थ को देने वाली',
    englishMeaning: 'Bestower of righteous action',
  },
  {
    word: 'चारु',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'सुन्दरम्',
    hindiMeaning: 'मनोहर',
    englishMeaning: 'Beautiful',
  },
  {
    word: 'परिष्कारकम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'संस्कारकम्',
    hindiMeaning: 'शुद्ध करने वाली',
    englishMeaning: 'Refiner',
  },
  {
    word: 'पुञ्जः',
    grammarTag: 'पुं.प्र.ए.व.',
    sanskritMeaning: 'राशिः',
    hindiMeaning: 'समूह',
    englishMeaning: 'Clump',
  },
  {
    word: 'प्रभा',
    grammarTag: 'स्त्री.प्र.ए.व.',
    sanskritMeaning: 'दीप्तिः',
    hindiMeaning: 'प्रकाश',
    englishMeaning: 'Light',
  },
  {
    word: 'भक्तिदम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'भक्तिं ददाति इति',
    hindiMeaning: 'भक्ति को देने वाली',
    englishMeaning: 'Bestover (Bestower) of Bhakti',
  },
  {
    word: 'माधुर्यधारा',
    grammarTag: 'स्त्री.प्र.ए.व.',
    sanskritMeaning: 'माधुर्यस्य धारा इति',
    hindiMeaning: 'मधुर रस की धारा',
    englishMeaning: 'Flow of Sweetness',
  },
  {
    word: 'विस्तारकम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'विस्तारं करोति / वितनोति यत्',
    hindiMeaning: 'विस्तार करने वाली',
    englishMeaning: 'Expander',
  },
  {
    word: 'लीलावनम्',
    grammarTag: 'नपुं.प्र.ए.व.',
    sanskritMeaning: 'लीलायाः वनम्',
    hindiMeaning: 'क्रीडा का उद्यान',
    englishMeaning: 'Garden for play',
  },
  {
    word: 'सत्पथः',
    grammarTag: 'पुं.प्र.ए.व.',
    sanskritMeaning: 'सन्मार्गः',
    hindiMeaning: 'सत्य मार्ग',
    englishMeaning: 'Noble Path',
  },
  {
    word: 'सन्दोहः',
    grammarTag: 'पुं.प्र.ए.व.',
    sanskritMeaning: 'समूहः',
    hindiMeaning: 'समूह',
    englishMeaning: 'Group',
  },
];

export const ch01Exercises: ExerciseGroup[] = [
  {
    id: 'ex-1',
    number: '१',
    titleSanskrit: 'गीतगान-अभ्यासः',
    titleEnglish: 'Choral Song Recitation Practice (Page 4)',
    items: [
      {
        prompt:
          'छात्राः मिलित्वा पृथक् पृथक् पञ्चानां छात्राणां लघुसमूहान् निर्माय यति-गति-लयपूर्वकं गीतगानस्य अभ्यासं करिष्यन्ति।',
        answer:
          'Form small groups of five students each and recite verses 1–6 together with proper caesura (यति), tempo (गति), and rhythm (लय), paying close attention to the refrain “संस्कृतम्” at the end of every line.',
        note: 'Recitation tip: Pause briefly before the final “संस्कृतम्” in each pada (4 padas per shloka) to bring out the lyrical cadence of the poet’s metre.',
      },
    ],
  },
  {
    id: 'ex-2',
    number: '२',
    titleSanskrit: 'एकपदेन उत्तरं लिखत',
    titleEnglish: 'Answer in One Word (Pages 4–5)',
    items: [
      {
        prompt: 'यथा — ज्ञानपुञ्जप्रभादर्शकं किम्?',
        answer: 'संस्कृतम्',
        note: 'Textbook example (प्रथमा एकवचनम्).',
      },
      {
        prompt: '(क) संस्कृतं कस्याः साधकम्?',
        answer: 'भारतीयैकतायाः',
        note: 'कस्याः (स्त्री. षष्ठी एक.) → भारतीयैकतायाः (भारतीयैकतासाधकम् — श्लोकः १)।',
      },
      {
        prompt: '(ख) सर्वदा संस्कृतं कस्य सन्दोहदम्?',
        answer: 'आनन्दस्य',
        note: 'कस्य (पुं. षष्ठी एक.) → आनन्दस्य (सर्वदानन्दसन्दोहदम् — श्लोकः १)।',
      },
      {
        prompt: '(ग) संस्कृतं कस्य प्रेरणादायकम्?',
        answer: 'सत्पथस्य',
        note: 'सत्पथप्रेरणादायकम् — श्लोकः २।',
      },
      {
        prompt: '(घ) संस्कृतं कासां परिष्कारकम्?',
        answer: 'सर्ववाणीनाम्',
        note: 'कासाम् (स्त्री. षष्ठी बहु.) → सर्ववाणीनाम् / वाणीनाम् (सर्ववाणीपरिष्कारकम् — श्लोकः २)।',
      },
      {
        prompt: '(ङ) कस्य विस्तारकं संस्कृतम्?',
        answer: 'विश्वबन्धुत्वस्य',
        note: 'विश्वबन्धुत्वविस्तारकम् — श्लोकः ३।',
      },
    ],
  },
  {
    id: 'ex-3',
    number: '३',
    titleSanskrit: 'अधोलिखितप्रश्नानाम् उत्तराणि पूर्णवाक्येन लिखत',
    titleEnglish: 'Answer the Following Questions in Complete Sentences (Page 5)',
    items: [
      {
        prompt: '(क) सर्वतः कस्याः संस्थापकं संस्कृतम्?',
        answer: 'सर्वतः शान्तेः संस्थापकं संस्कृतम्।',
        note: 'श्लोकः ३ — सर्वतः शान्तिसंस्थापकं संस्कृतम्।',
      },
      {
        prompt: '(ख) कीदृशं व्रतं संस्कृतम्?',
        answer: 'त्यागसन्तोषसेवाव्रतं संस्कृतम्।',
        note: 'श्लोकः ४ — त्यागसन्तोषसेवाव्रतं संस्कृतम्।',
      },
      {
        prompt: '(ग) कयोः सम्मेलनं संस्कृतम्?',
        answer: 'ज्ञानविज्ञानयोः सम्मेलनं संस्कृतम्।',
        note: 'कयोः (षष्ठी द्विवचनम्) → ज्ञानविज्ञानयोः (ज्ञानविज्ञानसम्मेलनम् — श्लोकः ४)।',
      },
      {
        prompt: '(घ) संस्कृतं कस्य चमत्कारकम्?',
        answer: 'संस्कृतं विश्वचेतसः चमत्कारकम्।',
        note: 'विश्वचेतस् (सकारान्तः नपुं.) षष्ठी एक. = विश्वचेतसः (श्लोकः ६)।',
      },
      {
        prompt: '(ङ) केषां यशः स्मारकं संस्कृतम्?',
        answer: 'संस्कृतं पूर्वजानां यशः स्मारकम्।',
        note: 'श्लोकः ६ — पूर्वजानां यशः स्मारकं संस्कृतम्।',
      },
    ],
  },
  {
    id: 'ex-4',
    number: '४',
    titleSanskrit: 'रिक्तस्थानानि पूरयन्तु',
    titleEnglish: 'Fill in the Blanks from the Song Verses (Page 5)',
    items: [
      {
        prompt: 'यथा — ........................-कारकं संस्कृतम्।',
        answer: 'सर्वभूतैकता (सर्वभूतैकता-कारकं संस्कृतम्।)',
        note: 'Textbook example from श्लोकः ३।',
      },
      {
        prompt: '(क) ........................ सम्पादकं संस्कृतम्।',
        answer: 'भारतीयत्व (भारतीयत्वसम्पादकं संस्कृतम्।)',
        note: 'श्लोकः १।',
      },
      {
        prompt: '(ख) ........................ दर्शकं संस्कृतम्।',
        answer: 'ज्ञानपुञ्जप्रभा (ज्ञानपुञ्जप्रभादर्शकं संस्कृतम्।)',
        note: 'श्लोकः १।',
      },
      {
        prompt: '(ग) ........................ संस्कारकं संस्कृतम्।',
        answer: 'सर्वमस्तिष्क (सर्वमस्तिष्कसंस्कारकं संस्कृतम्।)',
        note: 'श्लोकः २।',
      },
      {
        prompt: '(घ) कर्मदं ........................ भक्तिदं संस्कृतम्।',
        answer: 'ज्ञानदं',
        note: 'श्लोकः ५ — कर्मदं ज्ञानदं भक्तिदं संस्कृतम्।',
      },
      {
        prompt: '(ङ) सत्यनिष्ठं ........................ संस्कृतम्।',
        answer: 'शिवं सुन्दरं',
        note: 'श्लोकः ५ — सत्यनिष्ठं शिवं सुन्दरं संस्कृतम्।',
      },
      {
        prompt: '(च) शब्दलालित्य ........................ संस्कृतम्।',
        answer: 'लीलावनं',
        note: 'श्लोकः ६ — शब्दलालित्यलीलावनं संस्कृतम्।',
      },
    ],
  },
  {
    id: 'ex-5',
    number: '५',
    titleSanskrit: 'मञ्जूषायाः पदानि उपयुज्य षड् वाक्यानि रचयत',
    titleEnglish: 'Compose Six Sentences Using Words from the Box (Page 6)',
    matchingOptions: [
      'वाणीपरिष्कारिका',
      'एकता',
      'सर्वतः',
      'सेवा',
      'सुन्दरम्',
      'पूर्वजानाम्',
      'सत्पथे प्रेरयितुम्',
      'विश्वकल्याणाय',
      'त्यागस्य',
      'सन्तोषस्य',
      'विश्वबन्धुत्वविस्तारकम्',
    ],
    items: [
      {
        prompt: 'यथा — (वाणीपरिष्कारिका)',
        answer: 'वाणीपरिष्कारिका संस्कृत-भाषा भवति।',
        note: 'Textbook example sentence.',
      },
      {
        prompt: '(क) एकता / सर्वतः',
        answer: 'संस्कृतेन सर्वतः भारतीयानाम् एकता वर्धते।',
        note: 'Uses “सर्वतः” and “एकता”.',
      },
      {
        prompt: '(ख) सेवा / विश्वकल्याणाय',
        answer: 'अस्माभिः विश्वकल्याणाय निःस्वार्था सेवा कर्तव्या।',
        note: 'Uses “विश्वकल्याणाय” (चतुर्थी) and “सेवा”.',
      },
      {
        prompt: '(ग) सुन्दरम्',
        answer: 'कविना संस्कृतविषये सुन्दरं गीतं रचितम्।',
        note: 'Uses “सुन्दरम्”.',
      },
      {
        prompt: '(घ) पूर्वजानाम्',
        answer: 'पूर्वजानां ज्ञानवैभवं संस्कृतग्रन्थेषु सुरक्षितम् अस्ति।',
        note: 'Uses “पूर्वजानाम्”.',
      },
      {
        prompt: '(ङ) सत्पथे प्रेरयितुम्',
        answer: 'छात्रान् सत्पथे प्रेरयितुं सुभाषितानि अत्यन्तम् उपयोगिनी भवन्ति।',
        note: 'Uses “सत्पथे प्रेरयितुम्”.',
      },
      {
        prompt: '(च) त्यागस्य / सन्तोषस्य / विश्वबन्धुत्वविस्तारकम्',
        answer: 'त्यागस्य सन्तोषस्य च सन्देशवाहकं संस्कृतं विश्वबन्धुत्वविस्तारकम् अस्ति।',
        note: 'Uses “त्यागस्य”, “सन्तोषस्य”, and “विश्वबन्धुत्वविस्तारकम्”.',
      },
    ],
  },
  {
    id: 'ex-6',
    number: '६',
    titleSanskrit: 'अधोलिखितानां समस्तपदानाम् उदाहरणानुसारं विग्रहं कुरुत',
    titleEnglish: 'Dissolve the Following Compound Words (Samasa Vigraha) (Page 6)',
    items: [
      {
        prompt: 'यथा — भारतीयैकतासाधकम्',
        answer: 'भारतीयैकतायाः साधकम्।',
        note: 'षष्ठी तत्पुरुषः समासः (textbook example).',
      },
      {
        prompt: '(क) ज्ञानपुञ्जप्रभादर्शकम्',
        answer: 'ज्ञानपुञ्जस्य प्रभा = ज्ञानपुञ्जप्रभा, तस्याः दर्शकम्।',
        note: 'षष्ठी तत्पुरुषः समासः।',
      },
      {
        prompt: '(ख) सर्ववाणीपरिष्कारकम्',
        answer: 'सर्वासां वाणीनां परिष्कारकम्।',
        note: 'षष्ठी तत्पुरुषः समासः।',
      },
      {
        prompt: '(ग) विश्वबन्धुत्वविस्तारकम्',
        answer: 'विश्वबन्धुत्वस्य विस्तारकम्।',
        note: 'षष्ठी तत्पुरुषः समासः।',
      },
      {
        prompt: '(घ) सर्वभूतैकताकारकम्',
        answer: 'सर्वेषां भूतानाम् एकता = सर्वभूतैकता, तस्याः कारकम्।',
        note: 'षष्ठी तत्पुरुषः समासः।',
      },
      {
        prompt: '(ङ) शान्तिसंस्थापकम्',
        answer: 'शान्तेः संस्थापकम्।',
        note: 'षष्ठी तत्पुरुषः समासः।',
      },
      {
        prompt: '(च) ज्ञानविज्ञानसम्मेलनम्',
        answer: 'ज्ञानं च विज्ञानं च = ज्ञानविज्ञाने, तयोः सम्मेलनम्।',
        note: 'द्वन्द्वगर्भः षष्ठी तत्पुरुषः समासः।',
      },
    ],
  },
  {
    id: 'ex-7',
    number: '७',
    titleSanskrit: 'प्रदत्तमञ्जूषातः पर्यायपदानि चित्वा रिक्तस्थाने लिखत',
    titleEnglish: 'Select Synonyms from the Box to Complete the Sentences (Pages 6–7)',
    matchingOptions: ['उल्लासः', 'किरणः', 'जगत्', 'अनुपमा', 'तेजोराशयः', 'मानम्'],
    items: [
      {
        prompt: '(क) विद्वांसः ........................ भवन्ति।',
        answer: 'तेजोराशयः',
        note: 'पुञ्जः / राशिः (plural agreement with विद्वांसः → तेजोराशयः)।',
      },
      {
        prompt: '(ख) सूर्यस्य ........................ सर्वेषां प्राणिनां कृते हितकरः भवति।',
        answer: 'किरणः',
        note: 'प्रभा / किरणः (singular masculine agreement with हितकरः)।',
      },
      {
        prompt: '(ग) ईश्वरं स्मृत्वा ........................ उपजायते।',
        answer: 'उल्लासः',
        note: 'आनन्दः / उल्लासः।',
      },
      {
        prompt: '(घ) विद्यायाः ........................ अजरं भवति।',
        answer: 'मानम्',
        note: 'यशः / सम्मानम् / मानम् (neuter singular agreement with अजरम्)।',
      },
      {
        prompt: '(ङ) प्रकृतेः शोभा ........................ विद्यते।',
        answer: 'अनुपमा',
        note: 'चारु / अनुपमा (feminine singular agreement with शोभा)।',
      },
      {
        prompt: '(च) यत्र ........................ एकनीडं भवति।',
        answer: 'जगत्',
        note: 'विश्वम् / जगत् (“यत्र विश्वं भवत्येकनीडम्”)।',
      },
    ],
  },
  {
    id: 'ex-8',
    number: '८',
    titleSanskrit: 'अधोलिखितानां मेलनं कुरुत',
    titleEnglish: 'Match Column क with Column ख (Page 7)',
    matchingOptions: [
      '१. विस्तारकम्',
      '२. साधकम्',
      '३. दर्शकम्',
      '४. प्रेरणादायकम्',
      '५. व्रतम्',
    ],
    items: [
      {
        prompt: '(क) भारतीयैकतायाः',
        answer: '२. साधकम्',
        note: 'भारतीयैकतायाः साधकम् संस्कृतम्।',
      },
      {
        prompt: '(ख) सत्पथे',
        answer: '४. प्रेरणादायकम्',
        note: 'सत्पथप्रेरणादायकं संस्कृतम्।',
      },
      {
        prompt: '(ग) त्यागसन्तोषसेवारूपम्',
        answer: '५. व्रतम्',
        note: 'त्यागसन्तोषसेवाव्रतं संस्कृतम्।',
      },
      {
        prompt: '(घ) ज्ञानपुञ्जप्रभायाः',
        answer: '३. दर्शकम्',
        note: 'ज्ञानपुञ्जप्रभादर्शकं संस्कृतम्।',
      },
      {
        prompt: '(ङ) विश्वबन्धुत्वस्य',
        answer: '१. विस्तारकम्',
        note: 'विश्वबन्धुत्वविस्तारकं संस्कृतम्।',
      },
    ],
  },
];

export const ch01LiteraryHeritageAnnex: LiteraryHeritageAnnex = {
  title: 'कवि-परिचयः, स्वाध्यायान्मा प्रमदः तथा योग्यता-विस्तारः',
  subtitle:
    'Poet Profile (Pt. Vasudeva Shastri Dwivedi), Panchasheela & Classical Verses, and Speech Competition Rubric',
  pageRange: 'Pages 4, 7–8',
  poetIntro: {
    sectionTitle: 'कविपरिचयः (Page 4)',
    poetName: 'पण्डितः वासुदेव-शास्त्रि-द्विवेदिमहाभागः',
    bio: 'संस्कृतं प्रति समर्पितजीवनानां विदुषां मध्ये पण्डितः वासुदेव-शास्त्रि-द्विवेदिमहाभागः प्रमुखः अस्ति। एतेन वाराणस्यां सार्वभौमसंस्कृतप्रचारकार्यालयस्य स्थापना कृता, तथा च संस्कृतसाहित्यस्य प्रचार-प्रसारणार्थं ‘परमार्थसुधा’ नाम्न्याः पत्रिकायाः सम्पादनमपि कृतम्। संस्कृतस्य गौरवम् अधिकृत्य एतेन अनेके ग्रन्थाः प्रकाशिताः सन्ति।',
    bioEnglish:
      'Among scholars who dedicated their lives to Sanskrit, Pandit Vasudeva Shastri Dwivedi holds a distinguished place. He founded the Sarvabhauma Sanskrit Prachara Karyalaya in Varanasi and edited the journal “Paramarthasudha” to propagate Sanskrit literature, publishing several works celebrating the glory of Sanskrit.',
    notableWorks: [
      {
        title: 'सुरभारतीसन्देशः',
        note: 'Proclaims the enduring cultural and spiritual message of the Sanskrit language (Surabharati).',
      },
      {
        title: 'स्वर्गीयसंस्कृतकविसम्मेलनम्',
        note: 'An imaginative poetic gathering celebrating timeless Sanskrit poets.',
      },
      {
        title: 'भोजराज्ये संस्कृतसाम्राज्यम्',
        note: 'Depicts the golden era of Sanskrit learning and patronage under King Bhoja.',
      },
      {
        title: 'कौत्सस्य गुरुदक्षिणा',
        note: 'Classical narrative inspired by the Raghuvamsha episode of Kautsa’s offering to his preceptor.',
      },
    ],
  },
  swadhyayaSection: {
    sectionTitle: 'स्वाध्यायान्मा प्रमदः (Page 7)',
    panchasheelaTitle: 'पञ्चशीलं किम्?',
    panchasheelaIntro:
      'अहिंसा, सत्यम्, अस्तेयम्, ब्रह्मचर्यम्, मादकद्रव्याणां परिहारः इति एतेषां पञ्चानां नियमानां सम्यक् आचरणमेव पञ्चशीलम् इति उच्यते।',
    panchasheelaItems: [
      { term: '१. अस्तेयम्', meaning: 'Non-stealing & honesty in thought and deed' },
      { term: '२. अहिंसा', meaning: 'Non-violence & compassion toward all beings' },
      { term: '३. ब्रह्मचर्यम्', meaning: 'Self-restraint, discipline, and purity of conduct' },
      { term: '४. सत्यम्', meaning: 'Truthfulness in speech, mind, and action' },
      { term: '५. मादकद्रव्याणां परिहारः।', meaning: 'Complete abstention from intoxicants' },
    ],
    closingShlokasTitle: 'अतिरिक्त-पठनाय श्लोकाः (Supplementary Verses for Study)',
    closingShlokas: [
      {
        lines: [
          'एतद्देशप्रसूतस्य सकाशादग्रजन्मनः।',
          'स्वं स्वं चरित्रं शिक्षेरन् पृथिव्यां सर्वमानवाः॥',
        ],
        translation:
          'From the wise teachers born in this land, let all human beings across the earth learn their own highest character and conduct. (Manusmriti 2.20)',
      },
      {
        lines: [
          'संस्कृतं संस्कृतेर्मूलं विश्वकल्याणसाधनम्।',
          'वेदतत्त्वार्थसंजुष्टं लोकाऽऽलोककरं शिवम्॥',
        ],
        translation:
          'Sanskrit is the root of culture and the instrument of global welfare; filled with the essence of Vedic wisdom, it illuminates the world and brings auspiciousness.',
      },
      {
        lines: [
          'सत्याहिंसागुणैः श्रेष्ठा संस्कृतिर्या सनातनी।',
          'विश्वमानवकल्याणकारिणीयं सुसंहतिः॥',
        ],
        translation:
          'This eternal culture, pre-eminent through the virtues of truth and non-violence, is a harmonious bond that brings welfare to all humanity.',
      },
    ],
  },
  activitySection: {
    sectionTitle: 'यस्तु क्रियावान् मनुजः स विद्वान् (Page 8)',
    speechCompetitionTitle: '१. भाषणप्रतियोगिता (Speech Competition)',
    speechInstruction:
      '“संस्कृताधारिता भारतीयैकता” इति एतं विषयम् आधृत्य एका भाषणप्रतियोगिता आयोजनीया। शिक्षकः भाषणप्रतियोगितायां निम्नाङ्कितानां बिन्दूनां समावेशं करिष्यति।',
    rubricScores: ['५', '४', '३', '२', '१'],
    rubricRows: [
      {
        criterion: 'प्रवाहः',
        criterionEnglish: 'Fluency',
        descriptors: [
          'प्रवाहमयी प्रस्तुतिः',
          'उत्तमप्रवाहयुता प्रस्तुतिः',
          'प्रस्तुतिः सम्यक् अस्ति परन्तु अवरोधः दृश्यते',
          'अतिविलम्बेन विरामपूर्वकं प्रस्तुतिः',
          'अतीव निम्ना प्रस्तुतिः',
        ],
      },
      {
        criterion: 'शुद्धता',
        criterionEnglish: 'Accuracy',
        descriptors: [
          'पूर्णतया शुद्ध-समीचीन-वाक्यानां प्रयोगः',
          '१-२ अशुद्धयः दृश्यन्ते',
          '३-४ अशुद्धयः दृश्यन्ते',
          '५-६ अशुद्धयः दृश्यन्ते',
          'त्रुटिपूर्ण-वाक्य-संरचनाः',
        ],
      },
      {
        criterion: 'शब्दकोषः',
        criterionEnglish: 'Vocabulary',
        descriptors: [
          'समृद्ध-नूतनशब्दानां समावेशः',
          'विस्तृतः शब्दप्रयोगः',
          'सामान्यशब्दानां प्रयोगः',
          'कतिपयशब्दानां प्रयोगः',
          'द्वित्राः एव शब्दाः प्रयुक्ताः',
        ],
      },
    ],
    groupDiscussionTitle: '२. समूह-चर्चा (Group Discussion)',
    groupDiscussionPrompt:
      '२. विश्वबन्धुत्वभावनायाः विकासाय के मार्गाः अवलम्बनीयाः इति विषयमधिकृत्य सहपाठिभिः सह आलोचनां कुरुत।',
    groupDiscussionEnglish:
      'Discuss with your classmates what practical paths and values should be adopted to cultivate the spirit of universal brotherhood (विश्वबन्धुत्वम्) in daily life and society.',
  },
};
