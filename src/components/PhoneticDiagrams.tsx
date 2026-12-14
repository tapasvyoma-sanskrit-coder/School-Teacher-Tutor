import React from 'react';
import type { PhoneticDiagramKey } from '../types/curriculum';

interface PhoneticDiagramCardProps {
  diagramKey: PhoneticDiagramKey;
}

const SthanaKaranaDiagram: React.FC = () => {
  const pairs = [
    { num: '१', sthana: 'कण्ठः', varna: 'कण्ठ्याः', karana: 'कण्ठः (स्वस्थानम्)' },
    { num: '२', sthana: 'तालु', varna: 'तालव्याः', karana: 'जिह्वा-मध्यः' },
    { num: '३', sthana: 'मूर्धा', varna: 'मूर्धन्याः', karana: 'जिह्वा-उपाग्रः' },
    { num: '४', sthana: 'दन्तः', varna: 'दन्त्याः', karana: 'जिह्वा-अग्रः' },
    { num: '५', sthana: 'ओष्ठः', varna: 'ओष्ठ्याः', karana: 'ओष्ठः (स्वस्थानम्)' },
    { num: '६', sthana: 'नासिका', varna: 'नासिक्याः', karana: 'नासिका (स्वस्थानम्)' },
  ];

  return (
    <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-slate-900 font-devanagari">
          आस्यम् (नासिका + मुखम्) — षट् स्थानानि षट् करणानि च
        </span>
        <span className="text-xs text-slate-500">Page 145 Reference Chart</span>
      </div>

      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Clean Anatomical Vocal-Tract Schematic */}
        <div className="md:col-span-5 flex justify-center">
          <svg
            viewBox="0 0 260 220"
            className="w-full max-w-[260px] h-auto"
            role="img"
            aria-label="Vocal tract diagram showing the six places of articulation and articulators"
          >
            {/* Head outline */}
            <path
              d="M 195 25 C 145 18, 95 30, 70 68 L 50 96 C 46 101, 49 107, 56 108 L 62 110 L 58 124 C 55 129, 59 133, 66 134 L 62 146 C 60 153, 66 159, 76 159 L 85 159 C 87 175, 92 192, 102 206"
              fill="none"
              stroke="#334155"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Nasal cavity (6. Nasika) */}
            <path
              d="M 65 98 C 90 88, 130 85, 152 104"
              fill="none"
              stroke="#6366f1"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {/* Palate roof (Teeth -> Murdha -> Talu -> Throat) */}
            <path
              d="M 64 128 C 80 112, 118 106, 152 118 C 165 125, 168 148, 165 192"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            {/* Tongue curve (Jihva-agra -> upagra -> madhya) */}
            <path
              d="M 74 146 C 95 130, 128 128, 152 148 L 152 190"
              fill="#eef2ff"
              stroke="#4338ca"
              strokeWidth="2"
            />
            {/* 6 numbered points */}
            {/* 1. Kantha */}
            <circle cx="160" cy="176" r="10" fill="#1e1b4b" />
            <text x="160" y="180" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">1</text>
            <text x="176" y="180" fill="#1e1b4b" fontSize="11" fontWeight="600">कण्ठः</text>

            {/* 2. Talu */}
            <circle cx="136" cy="112" r="10" fill="#1e1b4b" />
            <text x="136" y="116" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">2</text>
            <text x="148" y="103" fill="#1e1b4b" fontSize="11" fontWeight="600">तालु</text>

            {/* 3. Murdha */}
            <circle cx="104" cy="110" r="10" fill="#1e1b4b" />
            <text x="104" y="114" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">3</text>
            <text x="98" y="94" textAnchor="middle" fill="#1e1b4b" fontSize="11" fontWeight="600">मूर्धा</text>

            {/* 4. Danta */}
            <circle cx="72" cy="126" r="10" fill="#1e1b4b" />
            <text x="72" y="130" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">4</text>
            <text x="16" y="128" fill="#1e1b4b" fontSize="11" fontWeight="600">दन्तः</text>

            {/* 5. Oshtha */}
            <circle cx="58" cy="142" r="10" fill="#1e1b4b" />
            <text x="58" y="146" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">5</text>
            <text x="12" y="150" fill="#1e1b4b" fontSize="11" fontWeight="600">ओष्ठः</text>

            {/* 6. Nasika */}
            <circle cx="96" cy="76" r="10" fill="#4338ca" />
            <text x="96" y="80" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">6</text>
            <text x="112" y="72" fill="#4338ca" fontSize="11" fontWeight="600">नासिका</text>

            <text x="114" y="160" textAnchor="middle" fill="#312e81" fontSize="10" fontWeight="600">जिह्वा</text>
          </svg>
        </div>

        {/* Paired Sthana -> Karana Grid */}
        <div className="md:col-span-7 divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-12 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-500">
            <div className="col-span-5 font-devanagari">(क) स्थानम्</div>
            <div className="col-span-7 font-devanagari">(ख) करणम् (Articulator)</div>
          </div>
          {pairs.map((p) => (
            <div
              key={p.num}
              className="grid grid-cols-12 px-3 py-2 text-xs items-center bg-white"
            >
              <div className="col-span-5 font-semibold text-slate-900 font-devanagari">
                <span className="text-indigo-800 mr-1.5">{p.num}.</span>
                {p.sthana}{' '}
                <span className="text-[11px] font-normal text-slate-500">({p.varna})</span>
              </div>
              <div className="col-span-7 text-slate-700 font-devanagari">{p.karana}</div>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-100 font-devanagari">
        तालु–मूर्धा–दन्त–स्थानेषु ‘जिह्वा’ करणम् (जिह्वा-मध्यः, जिह्वा-उपाग्रः, जिह्वा-अग्रः); कण्ठ–ओष्ठ–नासिका-स्थानेषु ‘स्वस्थानम्’ एव करणम्।
      </figcaption>
    </figure>
  );
};

const PrayatnaDegreesDiagram: React.FC = () => {
  const degrees = [
    {
      num: '१',
      name: 'स्पृष्ट-प्रयत्नः',
      desc: 'स्पष्ट-रूपेण स्पर्शः (Full Contact)',
      letters: 'स्पर्श-व्यञ्जनानि (२५: क–म)',
      gapY: 50,
      touch: 'full',
    },
    {
      num: '२',
      name: 'ईषत्-स्पृष्ट-प्रयत्नः',
      desc: 'स्वल्पम् एव स्पर्शः (Slight Touch)',
      letters: 'अन्तःस्थाः (४: य, र, ल, व)',
      gapY: 54,
      touch: 'light',
    },
    {
      num: '३',
      name: 'ईषद्-विवृत-प्रयत्नः',
      desc: 'लघुः विवरः / बहु समीपम् (Narrow Gap)',
      letters: 'ऊष्माणः (श, ष, स, ह) + अं, अः',
      gapY: 62,
      touch: 'near',
    },
    {
      num: '४',
      name: 'विवृत-प्रयत्नः',
      desc: 'स्फुटः विवरः / किञ्चित् समीपम् (Open)',
      letters: 'अ-कारं विहाय सर्वे स्वराः (२१)',
      gapY: 74,
      touch: 'open',
    },
  ];

  return (
    <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-slate-900 font-devanagari">
          चतुर्विधाः आभ्यन्तर-प्रयत्नाः (मूर्धन्य-उदाहरणेन तुलना)
        </span>
        <span className="text-xs text-slate-500">Pages 146–147</span>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {degrees.map((d) => (
          <div
            key={d.num}
            className="border border-slate-200 rounded-lg p-3 bg-slate-50/50 space-y-2"
          >
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-sm font-bold text-indigo-950 font-devanagari">
                ({d.num}) {d.name}
              </div>
              <span className="text-[11px] text-slate-500 font-devanagari">{d.desc}</span>
            </div>
            <svg viewBox="0 0 220 96" className="w-full h-24 bg-white rounded border border-slate-100">
              {/* Place (Sthana) upper arch */}
              <path
                d="M 20 34 Q 110 18 200 34"
                fill="none"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="110" y="16" textAnchor="middle" fill="#475569" fontSize="10">
                स्थानम् (मूर्धा)
              </text>
              {/* Tongue Karana */}
              <path
                d={`M 30 88 Q 110 ${d.gapY} 190 88`}
                fill="#e0e7ff"
                stroke="#312e81"
                strokeWidth="2.5"
              />
              {d.touch === 'full' && (
                <ellipse cx="110" cy="34" rx="18" ry="6" fill="#4338ca" opacity="0.25" />
              )}
              {d.touch === 'light' && (
                <circle cx="110" cy="34" r="5" fill="#4338ca" opacity="0.25" />
              )}
              {(d.touch === 'near' || d.touch === 'open') && (
                <line
                  x1="110"
                  y1="27"
                  x2="110"
                  y2={d.gapY - 12}
                  stroke="#d97706"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
              )}
              <text x="110" y="84" textAnchor="middle" fill="#1e1b4b" fontSize="10" fontWeight="600">
                करणम् (जिह्वा-उपाग्रः)
              </text>
            </svg>
            <div className="text-xs font-medium text-slate-700 font-devanagari">
              उत्पन्नाः वर्णाः — <span className="font-bold text-slate-900">{d.letters}</span>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
};

const SamvrtaAkaraDiagram: React.FC = () => (
  <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs sm:text-sm font-bold text-slate-900 font-devanagari">
        कण्ठ-स्थाने ‘अ-वर्णस्य’ वैशिष्ट्यम् — विवृतः बनाम् संवृतः
      </span>
      <span className="text-xs text-slate-500">Page 148</span>
    </div>
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="border border-slate-200 rounded-lg p-3.5 space-y-2 bg-slate-50/50">
        <div className="text-sm font-bold text-slate-900 font-devanagari">
          आ-कारः (दीर्घः), अ३-कारः (प्लुतः) → विवृत-प्रयत्नः
        </div>
        <svg viewBox="0 0 220 96" className="w-full h-24 bg-white rounded border border-slate-100">
          <path d="M 55 12 L 55 84" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 165 12 L 165 84" stroke="#312e81" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="62" y1="48" x2="158" y2="48" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
          <text x="110" y="42" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="700">
            स्फुटः विवरः
          </text>
          <text x="110" y="64" textAnchor="middle" fill="#475569" fontSize="10">
            अन्य-स्वराणाम् इव विवृतः
          </text>
          <text x="28" y="52" textAnchor="middle" fill="#0f172a" fontSize="9">पृष्ठ-भागः</text>
          <text x="192" y="52" textAnchor="middle" fill="#312e81" fontSize="9">अग्र-भागः</text>
        </svg>
      </div>

      <div className="border border-indigo-200 rounded-lg p-3.5 space-y-2 bg-indigo-50/40">
        <div className="text-sm font-bold text-indigo-950 font-devanagari">
          अ-कारः (ह्रस्वः) → संवृत-प्रयत्नः (अपवादः)
        </div>
        <svg viewBox="0 0 220 96" className="w-full h-24 bg-white rounded border border-indigo-100">
          <path d="M 88 12 Q 98 48 88 84" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 132 12 Q 122 48 132 84" fill="none" stroke="#4338ca" strokeWidth="3.5" strokeLinecap="round" />
          <text x="110" y="46" textAnchor="middle" fill="#312e81" fontSize="10" fontWeight="700">
            संकोचः
          </text>
          <text x="110" y="62" textAnchor="middle" fill="#4338ca" fontSize="9">
            संकीर्णता
          </text>
          <text x="45" y="52" textAnchor="middle" fill="#0f172a" fontSize="9">कण्ठ-स्थानम्</text>
          <text x="175" y="52" textAnchor="middle" fill="#312e81" fontSize="9">कण्ठ-करणम्</text>
        </svg>
      </div>
    </div>
    <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-100 font-devanagari">
      केवलं कण्ठ-स्थाने एव संवृत-प्रयत्नः भवति, तदपि केवलं ह्रस्वस्य अ-कारस्य उच्चारणार्थम् एव।
    </figcaption>
  </figure>
);

const FluteAnalogyDiagram: React.FC = () => (
  <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs sm:text-sm font-bold text-slate-900 font-devanagari">
        वेणु-दृष्टान्तः (Flute Analogy for Sthana, Karana & Abhyantara Prayatna)
      </span>
      <span className="text-xs text-slate-500">Page 149</span>
    </div>
    <div className="p-4 space-y-4">
      <svg viewBox="0 0 460 115" className="w-full max-w-xl mx-auto h-auto">
        {/* Bamboo Flute Body */}
        <rect x="20" y="46" width="420" height="24" rx="12" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
        {/* Blow hole */}
        <ellipse cx="52" cy="58" rx="7" ry="5" fill="#78350f" />
        {/* Six finger holes (Sthanani) */}
        {[130, 175, 220, 275, 320, 365].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy="58" r="7" fill={i === 1 ? '#4338ca' : i === 3 ? '#d97706' : '#78350f'} />
            {/* Finger tips hovering/touching */}
            <path
              d={`M ${cx} 18 L ${cx} ${i === 1 ? 50 : i === 3 ? 42 : 34}`}
              stroke="#312e81"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        ))}
        <text x="248" y="13" textAnchor="middle" fill="#312e81" fontSize="11" fontWeight="700">
          अङ्गुलयः → करणानि इव
        </text>
        <text x="248" y="92" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="700">
          अङ्गुलिच्छिद्राणि → स्थानानि इव
        </text>
        <text x="230" y="109" textAnchor="middle" fill="#334155" fontSize="10.5">
          अङ्गुलेः – अङ्गुलिच्छिद्रं प्रति यः प्रयत्नः, सः → आभ्यन्तर-प्रयत्नः इव
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-lg bg-amber-50/60 border border-amber-200 font-devanagari">
          <div className="font-bold text-amber-950">अङ्गुलिच्छिद्राणि</div>
          <div className="text-amber-900 mt-0.5">= षट् स्थानानि इव</div>
        </div>
        <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-200 font-devanagari">
          <div className="font-bold text-indigo-950">अङ्गुलयः</div>
          <div className="text-indigo-900 mt-0.5">= षट् करणानि इव</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-100 border border-slate-200 font-devanagari">
          <div className="font-bold text-slate-900">छिद्रं प्रति अङ्गुली-स्पर्शः / अन्तरम्</div>
          <div className="text-slate-700 mt-0.5">= पञ्च आभ्यन्तर-प्रयत्नाः इव</div>
        </div>
      </div>
    </div>
  </figure>
);

const VarnaClassificationDiagram: React.FC = () => (
  <figure className="bg-white border border-slate-200 rounded-xl overflow-hidden">
    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs sm:text-sm font-bold text-slate-900 font-devanagari">
        वर्णमाला — स्वराः (२२) तथा व्यञ्जनानि (३५) — आभ्यन्तर-प्रयत्न-सारणी
      </span>
      <span className="text-xs text-slate-500">Pages 150–151</span>
    </div>
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
      {/* Vowels */}
      <div className="border border-slate-200 rounded-lg p-3.5 space-y-2.5">
        <div className="font-bold text-sm text-indigo-950 font-devanagari">
          (१) स्वराः (२२ शुद्ध-स्वराः)
        </div>
        <div className="space-y-2 font-devanagari">
          <div className="p-2.5 rounded bg-indigo-50/70 border border-indigo-200">
            <div className="font-bold text-indigo-950">संवृत-प्रयत्नः (०१)</div>
            <div className="text-slate-800 mt-0.5">ह्रस्वः अ-कारः — कण्ठ-स्थाने</div>
          </div>
          <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
            <div className="font-bold text-slate-900">विवृत-प्रयत्नः (२१)</div>
            <div className="text-slate-700 mt-0.5">
              समानाक्षराणि (१३): आ, अ३ · इ, ई, इ३ · उ, ऊ, उ३ · ऋ, ॠ, ऋ३ · ऌ, ऌ३
            </div>
            <div className="text-slate-700 mt-1">
              सन्ध्यक्षराणि (०८): ए, ए३, ऐ, ऐ३ · ओ, ओ३, औ, औ३
            </div>
          </div>
        </div>
      </div>

      {/* Consonants */}
      <div className="border border-slate-200 rounded-lg p-3.5 space-y-2.5">
        <div className="font-bold text-sm text-slate-900 font-devanagari">
          (२) व्यञ्जनानि (३५)
        </div>
        <div className="space-y-2 font-devanagari">
          <div className="p-2 rounded bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-900">स्पर्शाः (२५) · स्पृष्ट-प्रयत्नः — </span>
            <span className="text-slate-700">क–ङ, च–ञ, ट–ण, त–न, प–म</span>
          </div>
          <div className="p-2 rounded bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-900">अन्तःस्थाः (०४) · ईषत्-स्पृष्टः — </span>
            <span className="text-slate-700">य, र, ल, व</span>
          </div>
          <div className="p-2 rounded bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-900">ऊष्माणः (०४) · ईषद्-विवृतः — </span>
            <span className="text-slate-700">श, ष, स, ह</span>
          </div>
          <div className="p-2 rounded bg-amber-50/70 border border-amber-200">
            <span className="font-bold text-amber-950">अयोगवाहौ (०२) · ईषद्-विवृतः — </span>
            <span className="text-amber-900">अनुस्वारः (अं), विसर्गः (अः)</span>
          </div>
        </div>
      </div>
    </div>
  </figure>
);

export const PhoneticDiagramCard: React.FC<PhoneticDiagramCardProps> = ({ diagramKey }) => {
  switch (diagramKey) {
    case 'sthana-karana':
      return <SthanaKaranaDiagram />;
    case 'prayatna-degrees':
      return <PrayatnaDegreesDiagram />;
    case 'samvrta-akara':
      return <SamvrtaAkaraDiagram />;
    case 'flute-analogy':
      return <FluteAnalogyDiagram />;
    case 'varna-classification':
      return <VarnaClassificationDiagram />;
    default:
      return null;
  }
};
