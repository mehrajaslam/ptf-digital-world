export type LanguageCode = 'en' | 'ur' | 'ar';

export const STITCH_IMAGES = {
  crest: '/images/ptf/ptf-crest.webp',
  heroDojang: '/images/ptf/presidents-cup-lahore.jpg',
  poomsaePose: '/images/ptf/poomsae-action.webp',
  newsChampionship: '/images/ptf/lahore-cup-highlights.jpg',
  newsReferee: '/images/ptf/atu-astana-2026.jpg',
  newsDanExam: '/images/ptf/korean-ambassador-cup.jpg',
  nationalGames: '/images/ptf/national-games-karachi.jpg',
  nepalOpen: '/images/ptf/nepal-open-team.jpg',
  heroArena: '/images/ptf/hero-arena.webp',
} as const;

export interface LocalizedStrings {
  dir: 'ltr' | 'rtl';
  brandTitle: string;
  brandSubtitle: string;
  inspectModules: string;
  nav: {
    platform: string;
    athletes: string;
    news: string;
    modules: string;
    governance: string;
    architecture: string;
    roadmap: string;
  };
  hero: {
    badgePrimary: string;
    badgeSecondary: string;
    headline: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metric1Label: string;
    metric2Label: string;
    metric3Label: string;
    dojangCaptionLeft: string;
    dojangCaptionRight: string;
  };
  rail: {
    title: string;
    disclaimer: string;
  };
  footerNote: string;
}

export const LOCALE_COPY: Record<LanguageCode, LocalizedStrings> = {
  en: {
    dir: 'ltr',
    brandTitle: 'PTF Digital Taekwondo World',
    brandSubtitle: 'BLUEPRINT · DEC 2026',
    inspectModules: 'Inspect Modules',
    nav: {
      platform: 'Platform',
      athletes: 'Athletes',
      news: 'News',
      modules: 'Modules',
      governance: 'Governance',
      architecture: 'Architecture',
      roadmap: 'Roadmap',
    },
    hero: {
      badgePrimary: 'Unified Taekwondo Ecosystem',
      badgeSecondary: 'Education & Simulation Plan',
      headline: 'World-class Taekwondo knowledge, 3D training, and virtual competition in one platform.',
      body: 'A single connected ecosystem for athletes, coaches, international referees, Kukkiwon examiners, and federations across English, Urdu, and Arabic — grounded in official WT, ATU, and Kukkiwon publications.',
      ctaPrimary: 'Explore Interactive Workbench',
      ctaSecondary: 'Review Source Hierarchy',
      metric1Label: 'Core Software Modules',
      metric2Label: 'Languages (EN · UR · AR)',
      metric3Label: '8-Phase Delivery Plan',
      dojangCaptionLeft: 'THREE.JS + REACT THREE FIBER · VIRTUAL DOJANG',
      dojangCaptionRight: 'Web · PWA · iOS · Android',
    },
    rail: {
      title: 'Blueprint Index',
      disclaimer:
        'Educational simulations are strictly separated from official WT competition judgments and Kukkiwon Dan certification.',
    },
    footerNote: 'Strategic Software & UI/UX Blueprint · Not an official WT, ATU, or Kukkiwon publication.',
  },
  ur: {
    dir: 'rtl',
    brandTitle: 'پی ٹی ایف ڈیجیٹل تائیکوانڈو ورلڈ',
    brandSubtitle: 'بلیو پرنٹ · دسمبر 2026',
    inspectModules: 'ماڈیولز دیکھیں',
    nav: {
      platform: 'پلیٹ فارم',
      athletes: 'کھلاڑی',
      news: 'خبریں',
      modules: 'ماڈیولز',
      governance: 'گورننس',
      architecture: 'آرکیٹیکچر',
      roadmap: 'روڈ میپ',
    },
    hero: {
      badgePrimary: 'متحدہ تائیکوانڈو ایکو سسٹم',
      badgeSecondary: 'تعلیم اور سمولیشن پلان',
      headline: 'عالمی معیار کا تائیکوانڈو علم، 3D تربیت، اور ورچوئل مقابلے ایک ہی پلیٹ فارم پر۔',
      body: 'کھلاڑیوں، کوچز، بین الاقوامی ریفریز، کوکی وون ممتحنین، اور فیڈریشنز کے لیے انگریزی، اردو اور عربی میں ایک مربوط نظام — مستند WT، ATU اور Kukkiwon قوانین پر مبنی۔',
      ctaPrimary: 'انٹرایکٹو ورک بینچ دیکھیں',
      ctaSecondary: 'مآخذ کا ڈھانچہ دیکھیں',
      metric1Label: 'بنیادی سافٹ ویئر ماڈیولز',
      metric2Label: 'زبانیں (EN · UR · AR)',
      metric3Label: '8 مرحلوں کا منصوبہ',
      dojangCaptionLeft: 'THREE.JS + REACT THREE FIBER · ورچوئل دوجانگ',
      dojangCaptionRight: 'ویب · PWA · iOS · Android',
    },
    rail: {
      title: 'بلیو پرنٹ انڈیکس',
      disclaimer:
        'تعلیمی سمولیشنز سرکاری WT مقابلے کے فیصلوں اور کوکی وون ڈین سرٹیفیکیشن سے مکمل طور پر الگ رکھی گئی ہیں۔',
    },
    footerNote: 'اسٹریٹجک سافٹ ویئر اور UI/UX بلیو پرنٹ · سرکاری WT، ATU یا Kukkiwon اشاعت نہیں۔',
  },
  ar: {
    dir: 'rtl',
    brandTitle: 'عالم التايكوندو الرقمي PTF',
    brandSubtitle: 'المخطط · ديسمبر 2026',
    inspectModules: 'استعراض الوحدات',
    nav: {
      platform: 'المنصة',
      athletes: 'الرياضيون',
      news: 'الأخبار',
      modules: 'الوحدات',
      governance: 'الحوكمة',
      architecture: 'البنية التقنية',
      roadmap: 'خارطة الطريق',
    },
    hero: {
      badgePrimary: 'منظومة التايكوندو الموحدة',
      badgeSecondary: 'خطة التعليم والمحاكاة',
      headline: 'معرفة التايكوندو العالمية والتدريب ثلاثي الأبعاد والمنافسات الافتراضية في منصة واحدة.',
      body: 'منظومة مترابطة للرياضيين والمدربين والحكام الدوليين وممتحني كوكيوون والاتحادات باللغات الإنجليزية والأردية والعربية — مستندة إلى منشورات WT وATU وكوكيوون الرسمية.',
      ctaPrimary: 'استكشاف بيئة العمل التفاعلية',
      ctaSecondary: 'مراجعة تسلسل المصادر',
      metric1Label: 'وحدة برمجية أساسية',
      metric2Label: 'لغات (EN · UR · AR)',
      metric3Label: 'خطة تسليم من 8 مراحل',
      dojangCaptionLeft: 'THREE.JS + REACT THREE FIBER · دوجانغ افتراضي',
      dojangCaptionRight: 'ويب · PWA · iOS · أندرويد',
    },
    rail: {
      title: 'فهرس المخطط',
      disclaimer:
        'تُفصل المحاكاة التعليمية تماماً عن قرارات بطولات الاتحاد العالمي الرسمية وشهادات الدان من كوكيوون.',
    },
    footerNote: 'مخطط برمجي وتجربة مستخدم استراتيجية · ليس إصداراً رسمياً من WT أو ATU أو كوكيوون.',
  },
};

export interface PoomsaeCatalogEntry {
  id: string;
  series: 'Taegeuk (Colour-Belt)' | 'Yudanja (Black-Belt)';
  name: string;
  korean: string;
  grade: string;
  symbol: string;
  floorPattern: string;
  keyMovements: string;
  stanceConsistency: string;
  confidenceLabel: string;
  totalMovements: number;
  steps: {
    stepNumber: number;
    technique: string;
    koreanTerm: string;
    stance: string;
    kneeAngle: string;
    alignmentScore: string;
    cue: string;
    kihap: boolean;
  }[];
}

export const POOMSAE_CATALOG: PoomsaeCatalogEntry[] = [
  {
    id: 'taegeuk-1',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 1 (Il Jang)',
    korean: '태극 1장',
    grade: '8th Geup',
    symbol: 'Keon (Heaven & Light)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Ap Seogi, Ap Kubi, Arae Makgi, Momtong An Makgi, Momtong Jireugi, Ap Chagi',
    stanceConsistency: '94.2%',
    confidenceLabel: 'High Conf.',
    totalMovements: 18,
    steps: [
      {
        stepNumber: 1,
        technique: 'Left Low Block (Arae Makgi)',
        koreanTerm: '왼앞서기 아래막기',
        stance: 'Ap Seogi (Walking Stance)',
        kneeAngle: '164° Front / 172° Rear',
        alignmentScore: '94.2%',
        cue: 'Keep torso upright; rotate blocking forearm cleanly at final 15% of travel.',
        kihap: false,
      },
      {
        stepNumber: 2,
        technique: 'Right Middle Punch (Momtong Jireugi)',
        koreanTerm: '오른앞서기 몸통지르기',
        stance: 'Ap Seogi (Walking Stance)',
        kneeAngle: '166° Front / 174° Rear',
        alignmentScore: '95.8%',
        cue: 'Align striking knuckles with solar plexus height; retract reaction hand to hip.',
        kihap: false,
      },
      {
        stepNumber: 10,
        technique: 'Front Kick + Middle Punch (Ap Chagi + Jireugi)',
        koreanTerm: '앞차고 몸통지르기',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '112° Front / 176° Rear',
        alignmentScore: '92.6%',
        cue: 'Chamber knee high before snapping ball of foot forward; land smoothly into Ap Kubi.',
        kihap: false,
      },
      {
        stepNumber: 18,
        technique: 'Final Middle Punch with Kihap',
        koreanTerm: '앞굽이 몸통지르기 (기합)',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '110° Front / 175° Rear',
        alignmentScore: '96.1%',
        cue: 'Hold 3 seconds after Kihap before Baro command; maintain front knee over ankle.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-2',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 2 (Ee Jang)',
    korean: '태극 2장',
    grade: '7th Geup',
    symbol: 'Tae (Lake & Joyfulness)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Olgul Makgi (High Block), Olgul Jireugi (Face Punch), Ap Chagi combinations',
    stanceConsistency: '93.0%',
    confidenceLabel: 'High Conf.',
    totalMovements: 18,
    steps: [
      {
        stepNumber: 4,
        technique: 'High Rising Block (Olgul Makgi)',
        koreanTerm: '앞굽이 얼굴막기',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '112° Front / 175° Rear',
        alignmentScore: '93.0%',
        cue: 'Position forearm 1 fist above forehead angled at 45°; inner firmness with outer gentleness.',
        kihap: false,
      },
      {
        stepNumber: 18,
        technique: 'Face Punch with Kihap',
        koreanTerm: '앞서기 얼굴지르기 (기합)',
        stance: 'Ap Seogi (Walking Stance)',
        kneeAngle: '165° Front / 173° Rear',
        alignmentScore: '94.5%',
        cue: 'Direct knuckles cleanly to philtrum height with sharp Kihap.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-3',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 3 (Sam Jang)',
    korean: '태극 3장',
    grade: '6th Geup',
    symbol: 'Ri (Fire & Sun)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Dwit Kubi (Back Stance), Sonnal Mok Chigi (Knife-Hand Strike), Sonnal Momtong Makgi',
    stanceConsistency: '92.1%',
    confidenceLabel: 'High Conf.',
    totalMovements: 20,
    steps: [
      {
        stepNumber: 7,
        technique: 'Knife-Hand Neck Strike (Sonnal Mok Chigi)',
        koreanTerm: '앞서기 한손날 목치기',
        stance: 'Ap Seogi (Walking Stance)',
        kneeAngle: '163° Front / 171° Rear',
        alignmentScore: '92.1%',
        cue: 'Snap knife-hand across center line at neck height; maintain vibrant fire rhythm.',
        kihap: false,
      },
      {
        stepNumber: 20,
        technique: 'Double Punch with Kihap',
        koreanTerm: '앞서기 두번지르기 (기합)',
        stance: 'Ap Seogi (Walking Stance)',
        kneeAngle: '164° Front / 174° Rear',
        alignmentScore: '93.7%',
        cue: 'Execute crisp two-beat punch cadence ending on sharp Kihap.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-4',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 4 (Sa Jang)',
    korean: '태극 4장',
    grade: '5th Geup',
    symbol: 'Jin (Thunder)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Sonnal Momtong Makgi, Pyeonson-kkeut Sewo-jjireugi (Spear-hand), Yeop Chagi (Side Kick)',
    stanceConsistency: '91.8%',
    confidenceLabel: 'High Conf.',
    totalMovements: 20,
    steps: [
      {
        stepNumber: 1,
        technique: 'Double Knife-Hand Middle Block',
        koreanTerm: '뒷굽이 손날몸통막기',
        stance: 'Dwit Kubi (Back Stance)',
        kneeAngle: '142° Front / 118° Rear',
        alignmentScore: '91.8%',
        cue: 'Distribute 70% weight on rear leg; align front heel with rear heel in L-shape.',
        kihap: false,
      },
      {
        stepNumber: 8,
        technique: 'Side Kick + Knife-Hand Block (Yeop Chagi)',
        koreanTerm: '옆차기 후 손날막기',
        stance: 'Dwit Kubi Transition',
        kneeAngle: '175° Extended Kick',
        alignmentScore: '89.4%',
        cue: 'Pivot supporting foot 180°; drive blade of foot horizontally at shoulder height.',
        kihap: false,
      },
      {
        stepNumber: 20,
        technique: 'Concluding Middle Punch with Kihap',
        koreanTerm: '앞굽이 몸통지르기 (기합)',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '108° Front / 174° Rear',
        alignmentScore: '94.0%',
        cue: 'Project Kihap sharply on impact; hold balanced posture until examiner signal.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-5',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 5 (Oh Jang)',
    korean: '태극 5장',
    grade: '4th Geup',
    symbol: 'Son (Wind)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Me-jumeok Naeryo Chigi (Hammer Fist), Palkup Chigi (Elbow Strike), Kkoa Seogi (Cross Stance)',
    stanceConsistency: '90.9%',
    confidenceLabel: 'High Conf.',
    totalMovements: 20,
    steps: [
      {
        stepNumber: 9,
        technique: 'Elbow Target Strike (Palkup Pyojeok Chigi)',
        koreanTerm: '앞굽이 팔굽표적치기',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '111° Front / 174° Rear',
        alignmentScore: '90.9%',
        cue: 'Transition smoothly from gentle wind cadence to explosive elbow strike.',
        kihap: false,
      },
      {
        stepNumber: 20,
        technique: 'Back-Fist Strike in Cross Stance with Kihap',
        koreanTerm: '꼬아서기 등주먹앞치기 (기합)',
        stance: 'Kkoa Seogi (Cross Stance)',
        kneeAngle: '126° Front / 130° Rear',
        alignmentScore: '92.4%',
        cue: 'Drop center of gravity firmly on cross stance landing with Kihap.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-6',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 6 (Yuk Jang)',
    korean: '태극 6장',
    grade: '3rd Geup',
    symbol: 'Gam (Water)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Hansonnal Bakkat Makgi, Dollyo Chagi (Roundhouse Kick), Arae Hecho Makgi',
    stanceConsistency: '91.2%',
    confidenceLabel: 'High Conf.',
    totalMovements: 19,
    steps: [
      {
        stepNumber: 6,
        technique: 'High Roundhouse Kick (Olgul Dollyo Chagi)',
        koreanTerm: '얼굴 돌려차기',
        stance: 'Pivot Transition',
        kneeAngle: '174° Extension',
        alignmentScore: '91.2%',
        cue: 'Pivot standing heel cleanly; whip instep horizontally with fluid water continuity.',
        kihap: false,
      },
      {
        stepNumber: 12,
        technique: 'High Turning Kick + Kihap',
        koreanTerm: '얼굴 돌려차기 (기합)',
        stance: 'Naranhi Seogi Reset',
        kneeAngle: '173° Extension',
        alignmentScore: '90.6%',
        cue: 'Deliver Kihap precisely on the second high Dollyo Chagi.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-7',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 7 (Chil Jang)',
    korean: '태극 7장',
    grade: '2nd Geup',
    symbol: 'Gan (Mountain)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Beom Seogi (Tiger Stance), Batangson Makgi, Bojumeok, Mureup Chigi (Knee Strike), Gawi Makgi',
    stanceConsistency: '90.1%',
    confidenceLabel: 'Med-High',
    totalMovements: 25,
    steps: [
      {
        stepNumber: 1,
        technique: 'Palm Block in Tiger Stance',
        koreanTerm: '범서기 바탕손 안막기',
        stance: 'Beom Seogi (Tiger Stance)',
        kneeAngle: '120° Rear / 146° Front',
        alignmentScore: '90.1%',
        cue: 'Sink 90% weight into rear leg like an immovable mountain.',
        kihap: false,
      },
      {
        stepNumber: 25,
        technique: 'Side Punch in Juchum Seogi with Kihap',
        koreanTerm: '주춤서기 옆지르기 (기합)',
        stance: 'Juchum Seogi (Horse Stance)',
        kneeAngle: '128° Symmetric',
        alignmentScore: '92.8%',
        cue: 'Keep knees pressed outward and spine vertical on concluding Kihap.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taegeuk-8',
    series: 'Taegeuk (Colour-Belt)',
    name: 'Taegeuk 8 (Pal Jang)',
    korean: '태극 8장',
    grade: '1st Geup',
    symbol: 'Gon (Earth)',
    floorPattern: 'Wang (王) — King',
    keyMovements: 'Dubal-dangseong Ap Chagi (Jumping Front Kick), Oesanteul Makgi, Danggyeo Teok Jireugi',
    stanceConsistency: '90.5%',
    confidenceLabel: 'Med-High',
    totalMovements: 24,
    steps: [
      {
        stepNumber: 4,
        technique: 'Jumping Front Kick (Twio Ap Chagi)',
        koreanTerm: '뛰어 앞차기 (기합)',
        stance: 'Airborne -> Ap Kubi',
        kneeAngle: '170° Peak Extension',
        alignmentScore: '88.7%',
        cue: 'Tuck non-kicking leg tightly at apex; absorb landing quietly into front stance.',
        kihap: true,
      },
      {
        stepNumber: 14,
        technique: 'Single Mountain Block (Oesanteul Makgi)',
        koreanTerm: '범서기 외산틀막기',
        stance: 'Beom Seogi (Tiger Stance)',
        kneeAngle: '122° Rear / 145° Front',
        alignmentScore: '92.1%',
        cue: 'Place 90% weight on bent rear leg; keep front ball of foot lightly touching mat.',
        kihap: false,
      },
    ],
  },
  {
    id: 'koryo',
    series: 'Yudanja (Black-Belt)',
    name: 'Koryo (1st Dan)',
    korean: '고려',
    grade: '1st Dan',
    symbol: 'Scholarly Spirit (Seonbi)',
    floorPattern: 'Seonbi (士) — Scholar',
    keyMovements: 'Geodeup Yeop Chagi (Double Side Kick), Ageumson Mok Chigi, Pyojok Chigi, Santeul Makgi',
    stanceConsistency: '93.4%',
    confidenceLabel: 'High Conf.',
    totalMovements: 30,
    steps: [
      {
        stepNumber: 2,
        technique: 'Double Side Kick (Geodeup Yeop Chagi)',
        koreanTerm: '거듭 옆차기',
        stance: 'Single-Leg Pivot',
        kneeAngle: '115° Low / 176° High',
        alignmentScore: '93.4%',
        cue: 'Execute low knee-level kick followed immediately by head-level kick without dropping leg.',
        kihap: false,
      },
      {
        stepNumber: 16,
        technique: 'Arc-Hand Neck Strike (Ageumson Mok Chigi)',
        koreanTerm: '앞굽이 아금손 목치기 (기합)',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '109° Front / 176° Rear',
        alignmentScore: '95.0%',
        cue: 'Strike smoothly at neck height with relaxed shoulder; sharp Kihap on completion.',
        kihap: true,
      },
    ],
  },
  {
    id: 'keumgang',
    series: 'Yudanja (Black-Belt)',
    name: 'Keumgang (2nd Dan)',
    korean: '금강',
    grade: '2nd Dan',
    symbol: 'Diamond & Mt. Geumgang',
    floorPattern: 'San (山) — Mountain',
    keyMovements: 'Hakdari Seogi (Crane Stance), Geumgang Makgi (Diamond Block), Keun Doljjogi',
    stanceConsistency: '91.0%',
    confidenceLabel: 'High Conf.',
    totalMovements: 27,
    steps: [
      {
        stepNumber: 8,
        technique: 'Crane Stance & Diamond Block',
        koreanTerm: '학다리서기 금강막기',
        stance: 'Hakdari Seogi (Crane Stance)',
        kneeAngle: '168° Standing / 85° Raised',
        alignmentScore: '91.0%',
        cue: 'Hold Hakdari Seogi completely motionless for 3 seconds with locked core stability.',
        kihap: false,
      },
      {
        stepNumber: 22,
        technique: 'Mountain Block in Horse Stance with Kihap',
        koreanTerm: '주춤서기 산틀막기 (기합)',
        stance: 'Juchum Seogi',
        kneeAngle: '126° Symmetric',
        alignmentScore: '92.7%',
        cue: 'Stomp cleanly into Juchum Seogi with simultaneous Santeul Makgi and Kihap.',
        kihap: true,
      },
    ],
  },
  {
    id: 'taebaek',
    series: 'Yudanja (Black-Belt)',
    name: 'Taebaek (3rd Dan)',
    korean: '태백',
    grade: '3rd Dan',
    symbol: 'Sacred Mt. Baekdu',
    floorPattern: 'Gong (工) — Artisan / Bridge',
    keyMovements: 'Jebi-pum Mok Chigi (Swallow Strike), Doljjogi, Twio Yeop Chagi, Gawi Makgi',
    stanceConsistency: '90.4%',
    confidenceLabel: 'Med-High',
    totalMovements: 26,
    steps: [
      {
        stepNumber: 5,
        technique: 'Swallow Form Neck Strike (Jebi-pum Mok Chigi)',
        koreanTerm: '앞굽이 제비품 목치기',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '110° Front / 174° Rear',
        alignmentScore: '90.4%',
        cue: 'Coordinate high knife-hand block and opposite neck strike in one fluid breath.',
        kihap: false,
      },
    ],
  },
  {
    id: 'pyongwon',
    series: 'Yudanja (Black-Belt)',
    name: 'Pyongwon (4th Dan)',
    korean: '평원',
    grade: '4th Dan',
    symbol: 'Vast Open Plain & Peace',
    floorPattern: 'Il (一) — Unity / Horizon',
    keyMovements: 'Hecheon Makgi, Palkup Ollyo Chigi, Hakdari Seogi + Yeop Chagi',
    stanceConsistency: '91.6%',
    confidenceLabel: 'High Conf.',
    totalMovements: 21,
    steps: [
      {
        stepNumber: 6,
        technique: 'Slow Spreading Block (Hecho Makgi)',
        koreanTerm: '나란히서기 아래헤쳐막기',
        stance: 'Naranhi Seogi',
        kneeAngle: '175° Symmetric',
        alignmentScore: '91.6%',
        cue: 'Maintain 5-second slow continuous tension representing breadth of the open plain.',
        kihap: false,
      },
    ],
  },
  {
    id: 'sipjin',
    series: 'Yudanja (Black-Belt)',
    name: 'Sipjin (5th Dan)',
    korean: '십진',
    grade: '5th Dan',
    symbol: 'Ten Symbols of Longevity',
    floorPattern: 'Sip (十) — Decimal Ten',
    keyMovements: 'Hwangso Makgi (Bull Block), Bawi Milgi (Rock Pushing), Sonbadak Geocho Makgi',
    stanceConsistency: '92.0%',
    confidenceLabel: 'High Conf.',
    totalMovements: 28,
    steps: [
      {
        stepNumber: 12,
        technique: 'Rock Pushing (Bawi Milgi)',
        koreanTerm: '앞굽이 바위밀기',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '112° Front / 174° Rear',
        alignmentScore: '92.0%',
        cue: 'Drive both palms forward steadily with rooted hips and controlled exhalation.',
        kihap: false,
      },
    ],
  },
  {
    id: 'jitae',
    series: 'Yudanja (Black-Belt)',
    name: 'Jitae (6th Dan)',
    korean: '지태',
    grade: '6th Dan',
    symbol: 'Earth & Human Connection',
    floorPattern: 'Hangul Vowel (ㅗ / ㄴ)',
    keyMovements: 'Hansonal Olgul Makgi, Geumgang Momtong Makgi, Jumeok Pyojeok Jireugi',
    stanceConsistency: '91.3%',
    confidenceLabel: 'High Conf.',
    totalMovements: 28,
    steps: [
      {
        stepNumber: 10,
        technique: 'Slow Diamond Body Block',
        koreanTerm: '앞굽이 금강몸통막기',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '110° Front / 175° Rear',
        alignmentScore: '91.3%',
        cue: 'Anchor weight firmly into the mat while projecting calm upper-body equilibrium.',
        kihap: false,
      },
    ],
  },
  {
    id: 'chonkwon',
    series: 'Yudanja (Black-Belt)',
    name: 'Chonkwon (7th Dan)',
    korean: '천권',
    grade: '7th Dan',
    symbol: 'Sky & Cosmic Majesty',
    floorPattern: 'Hangul Vowel (ㅜ)',
    keyMovements: 'Nalgae Pyogi (Spreading Wings), Soseum Jireugi (Rising Punch), Twio Yeop Chagi',
    stanceConsistency: '90.8%',
    confidenceLabel: 'Med-High',
    totalMovements: 26,
    steps: [
      {
        stepNumber: 3,
        technique: 'Spreading Wings (Nalgae Pyogi)',
        koreanTerm: '모아서기 날개펴기',
        stance: 'Moa Seogi (Closed Stance)',
        kneeAngle: '176° Upright',
        alignmentScore: '90.8%',
        cue: 'Open arms smoothly over 6 seconds with lifted sternum and relaxed shoulders.',
        kihap: false,
      },
    ],
  },
  {
    id: 'hansu',
    series: 'Yudanja (Black-Belt)',
    name: 'Hansu (8th Dan)',
    korean: '한수',
    grade: '8th Dan',
    symbol: 'Water & Unbreakable Flow',
    floorPattern: 'Su (水) — Water',
    keyMovements: 'Me-jumeok Yang-yeop-kuri Chigi, Agwison Kaljebi, Yeop Chagi',
    stanceConsistency: '91.5%',
    confidenceLabel: 'High Conf.',
    totalMovements: 27,
    steps: [
      {
        stepNumber: 7,
        technique: 'Kaljebi Arc-Hand Thrust',
        koreanTerm: '앞굽이 아귀손 칼제비',
        stance: 'Ap Kubi (Front Stance)',
        kneeAngle: '110° Front / 175° Rear',
        alignmentScore: '91.5%',
        cue: 'Redirect energy smoothly with circular forearm entry before snapping Kaljebi.',
        kihap: false,
      },
    ],
  },
  {
    id: 'ilyeo',
    series: 'Yudanja (Black-Belt)',
    name: 'Ilyeo (9th Dan)',
    korean: '일여',
    grade: '9th Dan',
    symbol: 'Oneness (Wonhyo)',
    floorPattern: 'Man (卍) — Cosmic Harmony',
    keyMovements: 'Bojumeok, Gyeotdari Chigi, Twio Yeop Chagi, Oesanteul Makgi',
    stanceConsistency: '92.9%',
    confidenceLabel: 'High Conf.',
    totalMovements: 23,
    steps: [
      {
        stepNumber: 1,
        technique: 'Covered Fist & Slow Crane Readiness',
        koreanTerm: '학다리서기 보주먹',
        stance: 'Hakdari Seogi',
        kneeAngle: '170° Standing / 86° Raised',
        alignmentScore: '92.9%',
        cue: 'Embody stillness where mind, breath, and technique merge into one detached state.',
        kihap: false,
      },
    ],
  },
];

export const POOMSAE_FORMS = POOMSAE_CATALOG;

export interface KyorugiTrainingCategory {
  category: string;
  content: string;
}

export const KYORUGI_TRAINING_MATRIX: KyorugiTrainingCategory[] = [
  { category: 'Basic kicks', content: 'Ap Chagi, Dollyo Chagi, Yop Chagi' },
  { category: 'Advanced kicks', content: 'Dwi Chagi, Dwi Huryeo Chagi, Naeryo Chagi' },
  { category: 'Turning techniques', content: 'Turning-kick variations and controlled combinations' },
  { category: 'Footwork', content: 'Step, slide, switch, cut, retreat and distance control' },
  { category: 'Defence', content: 'Evasion, blocking concepts, counterattack and defensive movement' },
  { category: 'Attack', content: 'Single attacks, combinations, timing and counterattacks' },
  { category: 'Tactics', content: 'Ring control, distance, tempo, match strategy and situational awareness' },
  { category: 'Conditioning', content: 'Speed, strength, flexibility, endurance, balance and recovery' },
  { category: 'Competition', content: 'Match preparation, rules awareness, weight-category education and performance review' },
];

export interface RefereeCommandItem {
  korean: string;
  hangul: string;
  meaning: string;
  usage: string;
}

export const WT_REFEREE_COMMANDS: RefereeCommandItem[] = [
  {
    korean: 'Shi-jak',
    hangul: '시작',
    meaning: 'Begin / Start',
    usage: 'Commences the round or resumes sparring after a stoppage.',
  },
  {
    korean: 'Kal-yeo',
    hangul: '갈여',
    meaning: 'Stop / Separate',
    usage: 'Immediately halts action for clashes, boundary exits, penalties, or IVR.',
  },
  {
    korean: 'Kye-sok',
    hangul: '계속',
    meaning: 'Continue',
    usage: 'Resumes sparring immediately following a temporary separation.',
  },
  {
    korean: 'Keu-man',
    hangul: '그만',
    meaning: 'Quit / End',
    usage: 'Signifies the official end of the round or match.',
  },
  {
    korean: 'Kye-shi',
    hangul: '계시',
    meaning: 'Medical Time (1 min)',
    usage: 'Starts the 1-minute injury/equipment recovery timer.',
  },
  {
    korean: 'Gam-jeom',
    hangul: '감점',
    meaning: 'Penalty (-1 / +1 Opp.)',
    usage: 'Adds 1 point to opponent; 5 Gam-jeoms in one round forfeits that round.',
  },
];

export interface OfficialSourceRecord {
  domain: string;
  source: string;
  authorityType: 'WT' | 'ATU' | 'Kukkiwon' | 'Manufacturer' | 'UX Benchmark';
  effectiveRef: string;
  boundary: string;
  url: string;
}

export const OFFICIAL_SOURCES_LIBRARY: OfficialSourceRecord[] = [
  {
    domain: 'Kyorugi Competition Rules & IR',
    source: 'World Taekwondo (WT) Rules & Documents',
    authorityType: 'WT',
    effectiveRef: 'Best-of-3 Rounds · Art. 14 Gam-jeom · Art. 21 IVR',
    boundary: 'Governing authority for international Kyorugi competition & IR licensing.',
    url: 'https://www.worldtaekwondo.org',
  },
  {
    domain: 'Poomsae Competition Rules',
    source: 'World Taekwondo Poomsae Rules (2024 Reference)',
    authorityType: 'WT',
    effectiveRef: '10.0 Scale (4.0 Accuracy / 6.0 Presentation · 0.1 & 0.3 Deductions)',
    boundary: 'Recognized (≤90s) & Freestyle (90–100s) judging calibration.',
    url: 'https://www.worldtaekwondo.org',
  },
  {
    domain: 'Virtual Taekwondo (VTKD)',
    source: 'World Taekwondo Virtual Taekwondo Rules (May 2025 Reference)',
    authorityType: 'WT',
    effectiveRef: 'May 2025 Regs · Non-contact AXIS tracking & Match Operator Cert',
    boundary: 'Strictly isolated software engine; never merged with Kyorugi rules.',
    url: 'https://www.worldtaekwondo.org',
  },
  {
    domain: 'Asian Continental Officiating & Coach Clinics',
    source: 'Asian Taekwondo Union (ATU)',
    authorityType: 'ATU',
    effectiveRef: 'ATU Kyorugi, Poomsae & Para IR Refresher & Selection Seminars',
    boundary: 'Regional Asian officiating seminars, coach dress/GMS compliance & championship selection.',
    url: 'https://asiantaekwondo.org',
  },
  {
    domain: 'Dan Curriculum, Master & Examiner Courses',
    source: 'Kukkiwon & World Taekwondo Academy (WTA) · Kukkiwon TCON',
    authorityType: 'Kukkiwon',
    effectiveRef: '40h Master Course · 24h Examiner Course (1st–3rd Class) · 1st–9th Dan',
    boundary: 'Prepares candidates & examiners; platform never independently awards official Dan ranks.',
    url: 'https://www.kukkiwon.or.kr',
  },
  {
    domain: 'Korean Technical & Domestic Standards',
    source: 'Korea Taekwondo Association (KTA) & Taekwondo Canada IR Resources',
    authorityType: 'Kukkiwon',
    effectiveRef: 'Korean terminology, Poomsae breakdowns & public IR rulebook case references',
    boundary: 'Supplementary educational curriculum and public referee case references.',
    url: 'https://www.koreataekwondo.co.kr',
  },
  {
    domain: 'Electronic PSS & Scoring Hardware',
    source: 'KP&P K2 & Daedo Official Product Documentation',
    authorityType: 'Manufacturer',
    effectiveRef: 'Hogu, headgear, foot-sensor & scoring threshold concepts',
    boundary: 'Independent simulator only; requires written OEM permission before live hardware link.',
    url: 'https://www.kpnptkd.com',
  },
  {
    domain: 'Workflow & UX Benchmarks',
    source: 'TKDflow · TOP-M / Stream Taekwondo · Paak',
    authorityType: 'UX Benchmark',
    effectiveRef: 'Bracket management, Poomsae practice UX & club administration',
    boundary: 'Inform product UX only; never treated as governing rule authorities.',
    url: 'https://www.streamtaekwondo.com',
  },
];

export interface CoachCurriculumTrack {
  id: string;
  body: 'WT / ATU' | 'Kukkiwon WTA';
  title: string;
  durationOrTier: string;
  requirements: string[];
  modulesCovered: string[];
}

export const COACH_AND_EXAMINER_CURRICULA: CoachCurriculumTrack[] = [
  {
    id: 'wt-kyorugi-coach',
    body: 'WT / ATU',
    title: 'WT / ATU Kyorugi Coach Certification (Level I & II)',
    durationOrTier: 'WT Global License (GMS) · Age 21+ · 70% Pass',
    requirements: [
      'Active WT Global Membership System (GMS) license & MNA recommendation',
      'Minimum 21 years old for Level I; prior Level I + experience for Level II',
      'Mandatory Field of Play formal suit dress code during semi-finals & finals',
    ],
    modulesCovered: [
      'Kyorugi competition rules, Gam-jeom & IVR protest card management',
      'Electronic PSS thresholds, athlete medical care & anti-doping compliance',
      'Safeguarding & youth athlete protection standards',
    ],
  },
  {
    id: 'wt-poomsae-coach',
    body: 'WT / ATU',
    title: 'WT / ATU Poomsae Coach Certification',
    durationOrTier: 'WT Global License (GMS) · Age 19+ · 70% Pass',
    requirements: [
      'Minimum 19 years old with verified coaching experience',
      'Completion of WT/ATU online & onsite curriculum + 70% final exam score',
      'Accreditation required for Field of Play coaching box access',
    ],
    modulesCovered: [
      'Recognized Poomsae 4.0 Accuracy & 6.0 Presentation criteria',
      'Freestyle Poomsae music sync, acrobatics & 90–100s timing limits',
      'Inspection desk uniform compliance & coach protest etiquette',
    ],
  },
  {
    id: 'kukkiwon-master',
    body: 'Kukkiwon WTA',
    title: 'Kukkiwon International Taekwondo Master Course',
    durationOrTier: '40 Hours Total (4–5 Days)',
    requirements: [
      'Theme 1 — Taekwondo Theory (6–8h): Courtesy, Spirit & History, Promotion Rules, Coaching Methods',
      'Theme 2 — Practical Training (24h): Colour-Belt Poomsae (8h), Black-Belt Poomsae (8h), Gyeorugi (8h)',
      'Theme 3 — Techniques & Lectures (6h): Terminology & Basics (4h), Demonstration & Gyeokpa Breaking (2h)',
    ],
    modulesCovered: [
      'Theme 4 — Special Lectures (4h): Qualifications of an Instructor & Cultural Values',
      'Standardized global Kukkiwon teaching methodology',
    ],
  },
  {
    id: 'kukkiwon-examiner',
    body: 'Kukkiwon WTA',
    title: 'Kukkiwon Poom/Dan Promotion Examiner Course',
    durationOrTier: '24 Hours Total (3 Days) · Classes 3rd / 2nd / 1st',
    requirements: [
      '3rd Class: Kukkiwon 4th Dan+ | 2nd Class: 6th Dan+ | 1st Class: 8th–9th Dan+',
      'Requires International Master qualification & residency/age prerequisites',
      'Subject 1 — Theory (8h): Promotion Rules (2h), Regulations (2h), Scorekeeping Methodology (4h)',
    ],
    modulesCovered: [
      'Subject 2 — Practical (10h): Terminology (2h), Colour-Belt Evaluation (4h), Black-Belt Evaluation (4h)',
      'Subject 3 — Special Lectures (2h): Examiner Duties, Ethics & Eligibility Verification',
    ],
  },
];

export interface RefereeCaseStudy {
  id: string;
  code: string;
  discipline: 'Kyorugi' | 'Poomsae';
  title: string;
  summary: string;
  actionOptions: { id: string; label: string }[];
  signalOptions: { id: string; label: string }[];
  correctActionId: string;
  correctSignalId: string;
  citation: string;
  rationale: string;
}

export const REFEREE_CASES: RefereeCaseStudy[] = [
  {
    id: 'case-1',
    code: 'WT KYORUGI ART. 14 · IVR CHECK',
    discipline: 'Kyorugi',
    title: 'Turning Head Kick vs. Falling Boundary Contact',
    summary:
      'At 00:14 remaining in Round 3, Hong executes a spinning hook kick (Dwi Huryeo Chagi) that grazes Chong’s headgear right as Hong’s supporting foot steps outside the boundary line.',
    actionOptions: [
      { id: 'valid-5', label: 'Award 5 pts Turning Head Kick + 1 pt Gam-jeom to Hong' },
      { id: 'invalid-out', label: 'Invalidate kick & award Gam-jeom only to Hong' },
      { id: 'valid-no-pen', label: 'Award 5 pts Turning Head Kick with no Gam-jeom' },
    ],
    signalOptions: [
      { id: 'ivr-kalyeo', label: 'Kal-yeo · IVR Check · Gam-jeom' },
      { id: 'kye-sok', label: 'Kye-sok (Continue without pause)' },
      { id: 'declare-win', label: 'Immediate Chong/Hong Winner Declaration' },
    ],
    correctActionId: 'valid-5',
    correctSignalId: 'ivr-kalyeo',
    citation: 'WT Kyorugi Competition Rules Art. 14 (Prohibited Acts) & Art. 21 (IVR)',
    rationale:
      'If valid head contact occurs before Hong crosses the boundary line, the turning head kick (5 pts) stands, and Hong simultaneously receives a Gam-jeom (+1 pt to Chong) for crossing the boundary line.',
  },
  {
    id: 'case-2',
    code: 'WT KYORUGI ART. 14 · CLINCH PENALTY',
    discipline: 'Kyorugi',
    title: 'Grabbing Hogu During Close-Range Exchange',
    summary:
      'Chong scores a 2-point trunk kick, then immediately hooks a hand behind Hong’s chest protector strap for 1.5 seconds to prevent a counter-kick.',
    actionOptions: [
      { id: 'gamjeom-chong', label: 'Keep 2 pts & issue Gam-jeom to Chong for grabbing' },
      { id: 'deduct-2', label: 'Cancel the 2-point kick & warn verbally' },
      { id: 'no-call', label: 'Allow clinch holding under 3 seconds' },
    ],
    signalOptions: [
      { id: 'kalyeo-gamjeom', label: 'Kal-yeo · Grabbing Signal · Gam-jeom' },
      { id: 'ivr-only', label: 'Request Referee Board IVR' },
      { id: 'kye-shi', label: 'Kye-shi (1-minute medical timeout)' },
    ],
    correctActionId: 'gamjeom-chong',
    correctSignalId: 'kalyeo-gamjeom',
    citation: 'WT Kyorugi Competition Rules Art. 14.2.3 (Grabbing or Holding Opponent)',
    rationale:
      'The prior valid PSS trunk score remains on the board, and the referee calls Kal-yeo followed by the official grabbing hand signal and Gam-jeom against Chong (+1 point to Hong).',
  },
  {
    id: 'case-3',
    code: 'WT POOMSAE ART. 12 · PRESENTATION',
    discipline: 'Poomsae',
    title: '3.5-Second Pause Between Taegeuk Transitions',
    summary:
      'During Recognized Poomsae U-30 Finals, a competitor pauses for 3.5 seconds mid-form after a side kick before initiating the next Knife-Hand Block.',
    actionOptions: [
      { id: 'deduct-03', label: 'Deduct 0.3 major accuracy/flow deduction (pause > 3s)' },
      { id: 'deduct-01', label: 'Deduct 0.1 minor accuracy deduction only' },
      { id: 'disqualify', label: 'Immediate disqualification from round' },
    ],
    signalOptions: [
      { id: 'score-sheet', label: 'Record 0.3 Deduction on Accuracy/Flow Panel' },
      { id: 'kalyeo-stop', label: 'Stop performance with Kal-yeo' },
      { id: 'restart-form', label: 'Order immediate restart of Taegeuk form' },
    ],
    correctActionId: 'deduct-03',
    correctSignalId: 'score-sheet',
    citation: 'WT Poomsae Competition Rules (2024 Revision) Art. 12 · Scoring Deductions',
    rationale:
      'An unintended pause exceeding 3 seconds during a form incurs a 0.3-point deduction in the Accuracy/Presentation rubric without halting the athlete’s performance.',
  },
];

export interface RolePathway {
  id: string;
  icon: string;
  accent: 'primary' | 'secondary';
  title: string;
  summary: string;
  unlockedModules: string[];
  guardrail: string;
  sampleAction: string;
}

export const ROLE_PATHWAYS: RolePathway[] = [
  {
    id: 'children',
    icon: 'child_care',
    accent: 'primary',
    title: 'Children & Beginners',
    summary:
      'Age-appropriate supervised learning, etiquette, basic stances, and safe flexibility routines without rapid weight-loss plans.',
    unlockedModules: ['1. Knowledge Centre', '2. Poomsae Academy (Geup)', '7. Kukkiwon Geup Pathway', '10. Age-Safe Conditioning'],
    guardrail: 'Child-Safety Lock: Rapid weight-cut advice disabled; parental/coach supervision gates enforced.',
    sampleAction: 'Practice Taegeuk 1 stance cues & Korean terminology quiz',
  },
  {
    id: 'athletes',
    icon: 'emoji_events',
    accent: 'primary',
    title: 'Competitive Athletes',
    summary:
      'Poomsae AI pose practice, Kyorugi tactical drills, conditioning plans, and an Athlete Digital Passport.',
    unlockedModules: ['2. Poomsae 3D & Pose AI', '3. Kyorugi Academy', '4. WT Virtual TKD', '14. Athlete Digital Passport'],
    guardrail: 'AI pose scores explicitly labeled as practice telemetry — never official match judging.',
    sampleAction: 'Inspect National Ranking standings & Digital Passport QR record',
  },
  {
    id: 'coaches',
    icon: 'co_present',
    accent: 'primary',
    title: 'Coaches & Club Admins',
    summary:
      'Structured lesson plans, WT/ATU Coach GMS pathways, Kukkiwon Master modules, and side-by-side video review tools.',
    unlockedModules: ['12. Coach & Instructor Academy', '11. Nutrition Literacy', '13. Club Roster & Events', '14. Athlete Passports'],
    guardrail: 'WT Kyorugi Level I (21+) & Poomsae Coach (19+) require 70% exam score & GMS accreditation.',
    sampleAction: 'Inspect 40-hour Kukkiwon Master & WT Coach Licensing syllabi',
  },
  {
    id: 'referees',
    icon: 'gavel',
    accent: 'secondary',
    title: 'International Referees',
    summary:
      'Separate Kyorugi and Poomsae syllabi, ATU/WT refresher modules, IVR protest scenarios, and PSS scoring limitation training.',
    unlockedModules: ['6. IR Training & Exam', '9. KP&P K2 PSS Simulator', '1. Versioned WT Rulebooks', '15. Citation Assistant'],
    guardrail: 'Disputed edge-case rulings always escalate to certified human International Referees.',
    sampleAction: 'Complete IVR decision-point case studies with WT Art. 14 citations',
  },
  {
    id: 'examiners',
    icon: 'workspace_premium',
    accent: 'secondary',
    title: 'Dan Candidates & Examiners',
    summary:
      '1st–9th Dan preparation, 24h Kukkiwon Examiner curriculum, Korean theory exams, and QR-verified authorized records.',
    unlockedModules: ['7. Kukkiwon Dan Academy', '8. Dan Promotion Exam Prep', '14. QR Certificate Tracking'],
    guardrail: 'Prepares candidates & examiners; platform never issues official Kukkiwon Dan ranks.',
    sampleAction: 'Review 3rd/2nd/1st Class Examiner scoring sheets & prerequisites',
  },
  {
    id: 'federation',
    icon: 'account_balance',
    accent: 'secondary',
    title: 'Federation & Tournament Ops',
    summary:
      'Role-based permissions, club management, tournament brackets, audit logs, and content version governance.',
    unlockedModules: ['13. Tournament Management', '16. Federation Admin Dashboard', '1. Rule Version Governance'],
    guardrail: 'Immutable audit trail for rulebook effective dates, bracket draws, and RBAC changes.',
    sampleAction: 'Audit active WT, ATU & Kukkiwon rule versions & regional club status',
  },
];

export interface AthleteRecord {
  id: string;
  rank: number;
  initials: string;
  badgeColor: 'primary' | 'secondary' | 'tertiary';
  name: string;
  city: string;
  club: string;
  discipline: 'kyorugi' | 'poomsae';
  division: string;
  dan: string;
  points: number;
  featuredMetricLabel: string;
  featuredMetricValue: string;
  kukkiwonId: string;
  recentEvents: { event: string; result: string; date: string }[];
  passportNotes: string;
}

export const ATHLETES: AthleteRecord[] = [
  {
    id: 'hamza-tariq',
    rank: 1,
    initials: 'HT',
    badgeColor: 'primary',
    name: 'Hamza Tariq',
    city: 'Islamabad',
    club: 'Islamabad Dojang',
    discipline: 'kyorugi',
    division: "Men's -68 kg",
    dan: '3rd Dan',
    points: 1420,
    featuredMetricLabel: 'POINTS',
    featuredMetricValue: '1,420 pts',
    kukkiwonId: 'KKW-PK-048291',
    recentEvents: [
      { event: 'National Senior Trials — Islamabad', result: 'Gold Medal (-68 kg)', date: 'Dec 2026' },
      { event: 'South Asian Open Invitational', result: 'Silver Medal', date: 'Sep 2026' },
    ],
    passportNotes: 'Cleared medical & anti-doping literacy module; verified 3rd Dan Kukkiwon record.',
  },
  {
    id: 'ayesha-khan',
    rank: 2,
    initials: 'AK',
    badgeColor: 'secondary',
    name: 'Ayesha Khan',
    city: 'Lahore',
    club: 'Lahore Elite',
    discipline: 'kyorugi',
    division: "Women's -57 kg",
    dan: '2nd Dan',
    points: 1315,
    featuredMetricLabel: 'POINTS',
    featuredMetricValue: '1,315 pts',
    kukkiwonId: 'KKW-PK-051944',
    recentEvents: [
      { event: 'National Senior Trials — Islamabad', result: 'Gold Medal (-57 kg)', date: 'Dec 2026' },
      { event: 'Punjab Inter-Club Cup', result: 'Gold Medal', date: 'Aug 2026' },
    ],
    passportNotes: 'High-speed turning kick specialization; 92% PSS sensor trigger consistency in training.',
  },
  {
    id: 'zainab-malik',
    rank: 3,
    initials: 'ZM',
    badgeColor: 'tertiary',
    name: 'Zainab Malik',
    city: 'Karachi',
    club: 'Karachi Club',
    discipline: 'poomsae',
    division: 'Recognized Poomsae U-30',
    dan: '4th Dan',
    points: 1280,
    featuredMetricLabel: 'FORM AVG',
    featuredMetricValue: '8.46 / 10',
    kukkiwonId: 'KKW-PK-033108',
    recentEvents: [
      { event: 'National Poomsae Championship', result: 'Gold (8.46 Avg)', date: 'Dec 2026' },
      { event: 'Asian Online Poomsae Showcase', result: 'Finalist (8.32)', date: 'Oct 2026' },
    ],
    passportNotes: '4th Dan Master Candidate; completed Koryo through Sipjin 360° telemetry review.',
  },
  {
    id: 'bilal-ahmed',
    rank: 4,
    initials: 'BA',
    badgeColor: 'primary',
    name: 'Bilal Ahmed',
    city: 'Peshawar',
    club: 'KP Martial Arts Center',
    discipline: 'kyorugi',
    division: "Men's -80 kg",
    dan: '2nd Dan',
    points: 1190,
    featuredMetricLabel: 'POINTS',
    featuredMetricValue: '1,190 pts',
    kukkiwonId: 'KKW-PK-059012',
    recentEvents: [
      { event: 'National Senior Trials — Islamabad', result: 'Silver Medal (-80 kg)', date: 'Dec 2026' },
    ],
    passportNotes: 'Active heavyweight squad member; conditioning & flexibility track complete.',
  },
  {
    id: 'saad-qureshi',
    rank: 5,
    initials: 'SQ',
    badgeColor: 'secondary',
    name: 'Saad Qureshi',
    city: 'Rawalpindi',
    club: 'Pindi Tigers Academy',
    discipline: 'poomsae',
    division: 'Freestyle Poomsae O-17',
    dan: '3rd Dan',
    points: 1145,
    featuredMetricLabel: 'FORM AVG',
    featuredMetricValue: '8.12 / 10',
    kukkiwonId: 'KKW-PK-044780',
    recentEvents: [
      { event: 'National Poomsae Championship', result: 'Gold (Freestyle O-17)', date: 'Dec 2026' },
    ],
    passportNotes: 'Specializes in acrobatic jumping kicks & synchronized team freestyle routines.',
  },
];

export interface NewsItem {
  id: string;
  category: 'championships' | 'refereeing' | 'dan-exams';
  categoryLabel: string;
  accent: 'primary' | 'secondary';
  date: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  location: string;
  fullBody: string[];
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'presidents-cup-lahore',
    category: 'championships',
    categoryLabel: 'Championships',
    accent: 'primary',
    date: 'Aug 2026',
    title: '8th WT President’s Cup — Asian Region 2026 (Lahore)',
    summary:
      'World-class Kyorugi, Poomsae, and Para Taekwondo competition hosted in Lahore with participation from 38 countries.',
    image: STITCH_IMAGES.newsChampionship,
    imageAlt: '8th WT President’s Cup Asian Region 2026 championship highlights in Lahore',
    location: 'Lahore, Pakistan',
    fullBody: [
      'Pakistan proudly hosted the 8th World Taekwondo President’s Cup (Asian Region) in Lahore in August 2026, bringing together elite athletes, coaches, and International Referees from 38 countries.',
      'Competition tracks spanned Kyorugi, Recognized & Freestyle Poomsae, and Para Taekwondo under official WT rules and electronic PSS scoring.',
    ],
  },
  {
    id: 'atu-astana-council',
    category: 'refereeing',
    categoryLabel: 'Refereeing & ATU',
    accent: 'secondary',
    date: 'Nov 2026',
    title: 'PTF Chairman Attends ATU Extraordinary Council Meeting',
    summary:
      'Meetings with World Taekwondo and Asian Taekwondo Union leadership on Asian officiating, coach education, and championship governance.',
    image: STITCH_IMAGES.newsReferee,
    imageAlt: 'PTF Chairman with World Taekwondo and Asian Taekwondo Union leadership in Astana',
    location: 'Astana, Kazakhstan',
    fullBody: [
      'The Chairman of the Pakistan Taekwondo Federation and Council Member of the Asian Taekwondo Union attended the ATU Extraordinary Council Meeting in Astana in November 2026.',
      'Discussions reinforced alignment on WT/ATU International Referee refresher standards, Field of Play coach certification, and regional athlete pathways.',
    ],
  },
  {
    id: 'korean-ambassador-cup',
    category: 'dan-exams',
    categoryLabel: 'National & Poomsae',
    accent: 'secondary',
    date: 'Jan 2026',
    title: '18th Korean Ambassador National Kyorugi & Poomsae Championship',
    summary:
      'National Junior, Cadet, Kyorugi & Poomsae athletes competed at Shahbaz Sharif Sports Complex, Rawalpindi.',
    image: STITCH_IMAGES.newsDanExam,
    imageAlt: '18th Korean Ambassador National Junior Cadet Kyorugi and Poomsae Championship in Rawalpindi',
    location: 'Shahbaz Sharif Sports Complex, Rawalpindi',
    fullBody: [
      'Junior, Cadet, and Senior divisions competed across Kyorugi and Kukkiwon Poomsae events at the 18th Korean Ambassador National Championship in Rawalpindi.',
      'Official results feed into PTF national standings and Kukkiwon Dan progression records.',
    ],
  },
  {
    id: 'national-games-karachi',
    category: 'championships',
    categoryLabel: 'Championships',
    accent: 'primary',
    date: 'Jan 2026',
    title: 'Taekwondo Competition — 35th National Games, Karachi',
    summary:
      'Provincial and departmental squads contested official Taekwondo medals under Pakistan Taekwondo Federation supervision.',
    image: STITCH_IMAGES.nationalGames,
    imageAlt: 'Taekwondo competition at the 35th National Games in Karachi',
    location: 'Karachi, Pakistan',
    fullBody: [
      'The Taekwondo events of the 35th National Games in Karachi were conducted under official PTF technical supervision using WT competition rules.',
      'Provincial teams competed across senior Kyorugi weight categories and Poomsae divisions.',
    ],
  },
  {
    id: 'mount-everest-open',
    category: 'championships',
    categoryLabel: 'Championships',
    accent: 'primary',
    date: 'Feb 2026',
    title: '4th Mount Everest Open International Taekwondo Championship',
    summary:
      'Pakistan national squad delivered a remarkable international medal performance under PTF leadership.',
    image: STITCH_IMAGES.nepalOpen,
    imageAlt: 'Pakistan national Taekwondo team at the 4th Mount Everest Open International Championship',
    location: 'Nepal',
    fullBody: [
      'Representing Pakistan at the 4th Mount Everest Open International Taekwondo Championship, national athletes earned podium finishes against regional contenders.',
      'Match telemetry and tournament logs help prepare athletes for Asian and World Taekwondo ranking events.',
    ],
  },
  {
    id: 'ptf-arena-showcase',
    category: 'dan-exams',
    categoryLabel: 'Poomsae & Arena',
    accent: 'secondary',
    date: 'Mar 2025',
    title: 'PTF National Technical Showcase & Dojang Standards',
    summary:
      'Archival federation visual archive highlighting national Taekwondo training and Kukkiwon technical standards.',
    image: STITCH_IMAGES.heroArena,
    imageAlt: 'Pakistan Taekwondo Federation national arena and technical demonstration',
    location: 'Islamabad / Lahore',
    fullBody: [
      'Featured in the official pakistantaekwondo.com media archive, showcasing national athletes and federation mat standards.',
      'All training modules in PTF Digital Taekwondo World pair visual archives with WT, ATU, and Kukkiwon technical references.',
    ],
  },
];

export interface ModuleItem {
  number: number;
  name: string;
  shortDesc: string;
  phase: string;
  owners: string;
  complianceNote: string;
}

export interface ModuleGroup {
  id: string;
  title: string;
  accent: 'primary' | 'secondary';
  items: ModuleItem[];
}

export const MODULE_GROUPS: ModuleGroup[] = [
  {
    id: 'knowledge-ai',
    title: 'Knowledge & AI Coaching',
    accent: 'primary',
    items: [
      {
        number: 1,
        name: 'World Taekwondo Knowledge Centre',
        shortDesc: 'Versioned rules, terminology & source dates',
        phase: 'Phase 1 (Weeks 1–3)',
        owners: 'Federation Content Admins & IR Panel',
        complianceNote: 'Tracks issuing body (WT, ATU, Kukkiwon), effective date, and superseded status for every document.',
      },
      {
        number: 15,
        name: 'AI Taekwondo Master',
        shortDesc: 'Curated Gemini RAG assistant with rule citations',
        phase: 'Phase 8 (Weeks 23–26)',
        owners: 'All Authenticated Roles',
        complianceNote: 'Restricted to curated official library; refuses unverified rulings and cites exact rule sections.',
      },
      {
        number: 10,
        name: 'Fitness, Flexibility & Conditioning',
        shortDesc: 'Age-safe high-kick & agility plans',
        phase: 'Phase 3 (Weeks 7–9)',
        owners: 'Athletes, Children & Coaches',
        complianceNote: 'Includes warm-up progressions and pediatric joint-safety guardrails.',
      },
      {
        number: 11,
        name: 'Taekwondo Nutrition AI',
        shortDesc: 'Healthy athlete weight-management literacy',
        phase: 'Phase 8 (Weeks 23–26)',
        owners: 'Senior Athletes & Coaches',
        complianceNote: 'Prohibits rapid dehydration/weight-cutting guidance; locked for youth accounts.',
      },
    ],
  },
  {
    id: 'technical-3d',
    title: 'Technical & 3D Academies',
    accent: 'primary',
    items: [
      {
        number: 2,
        name: 'Complete Kukkiwon Poomsae Academy',
        shortDesc: '360° forms & MediaPipe pose feedback',
        phase: 'Phase 2 (Weeks 4–6)',
        owners: 'Beginners, Athletes & Dan Candidates',
        complianceNote: 'Covers all 8 Taegeuk & 9 Dan forms (Koryo–Ilyeo) with confidence intervals and lighting caveats.',
      },
      {
        number: 3,
        name: 'Kyorugi Technical Training Academy',
        shortDesc: 'Kicks, footwork, tactics & drills',
        phase: 'Phase 3 (Weeks 7–9)',
        owners: 'Athletes & Coaches',
        complianceNote: '9 structured training categories aligned with WT competition target zones.',
      },
      {
        number: 4,
        name: 'WT Virtual Taekwondo Competition',
        shortDesc: 'Dedicated May 2025 Virtual TKD rules',
        phase: 'Phase 7 (Weeks 16–22)',
        owners: 'Competitive Athletes & Event Ops',
        complianceNote: 'Strictly isolated from conventional Kyorugi rule engine per May 2025 WT regulations.',
      },
      {
        number: 5,
        name: 'Realistic 3D Kyorugi Game',
        shortDesc: 'AI opponents, arena & replay analytics',
        phase: 'Phase 7 (Weeks 16–22)',
        owners: 'Athletes & Youth Learners',
        complianceNote: 'Built on Three.js + React Three Fiber with slow-motion tactical replay.',
      },
    ],
  },
  {
    id: 'officiating-dan',
    title: 'Officiating, Dan & PSS',
    accent: 'secondary',
    items: [
      {
        number: 6,
        name: 'International Referee Training & Exam',
        shortDesc: 'Kyorugi & Poomsae case studies',
        phase: 'Phase 5 (Weeks 12–13)',
        owners: 'International & National Referees',
        complianceNote: 'Separate WT/ATU Kyorugi & Poomsae tracks with expert-verified IVR answer keys.',
      },
      {
        number: 7,
        name: 'Kukkiwon Geup, Poom & Dan Academy',
        shortDesc: 'Beginner to 9th Dan pathway',
        phase: 'Phase 4 (Weeks 10–11)',
        owners: 'Students, Dan Candidates & Examiners',
        complianceNote: 'Maps Geup, Poom, and 1st–9th Dan curriculum milestones accurately.',
      },
      {
        number: 8,
        name: 'Dan Promotion Exam Preparation',
        shortDesc: 'Eligibility, theory & scoring sheets',
        phase: 'Phase 4 (Weeks 10–11)',
        owners: 'Dan Candidates & Examiners',
        complianceNote: 'Educational prep aligned with 24h Kukkiwon Examiner course; never grants official Dan ranks.',
      },
      {
        number: 9,
        name: 'KP&P K2 & Electronic PSS Simulator',
        shortDesc: 'Independent scoring education',
        phase: 'Phase 6 (Weeks 14–15)',
        owners: 'Referees, Coaches & Athletes',
        complianceNote: 'Zero unauthorized OEM hardware links; requires written vendor permission for live hardware.',
      },
    ],
  },
  {
    id: 'clubs-governance',
    title: 'Clubs, Events & Governance',
    accent: 'secondary',
    items: [
      {
        number: 12,
        name: 'Coach & Instructor Academy',
        shortDesc: 'Lesson plans & instructional resources',
        phase: 'Phase 3 (Weeks 7–9)',
        owners: 'Coaches & Club Admins',
        complianceNote: 'Integrates WT/ATU Coach Certification (70% pass) & 40h Kukkiwon Master modules.',
      },
      {
        number: 13,
        name: 'Competition & Tournament Management',
        shortDesc: 'Registration, brackets & schedules',
        phase: 'Phase 7 (Weeks 16–22)',
        owners: 'Tournament Ops & Club Admins',
        complianceNote: 'Supports national/provincial brackets, weigh-in divisions, and mat schedules.',
      },
      {
        number: 14,
        name: 'Athlete Digital Passport',
        shortDesc: 'Belt/Dan history, progress & achievements',
        phase: 'Phase 2 (Weeks 4–6)',
        owners: 'Athletes, Coaches & Federation Ops',
        complianceNote: 'Shared profile across all modules with QR-verified record references.',
      },
      {
        number: 16,
        name: 'Federation Administration Dashboard',
        shortDesc: 'Multi-role permissions & audit logs',
        phase: 'Phase 1 (Weeks 1–3)',
        owners: 'PTF Federation Administrators',
        complianceNote: 'Enforces RBAC, content publishing approval, and immutable security audit logs.',
      },
    ],
  },
];

export interface PhaseDetail {
  id: number;
  label: string;
  weeksShort: string;
  weeksHeader: string;
  releaseBadge: string;
  title: string;
  desc: string;
  tags: string[];
}

export const ROADMAP_PHASES: PhaseDetail[] = [
  {
    id: 1,
    label: 'Phase 1 · Knowledge Centre & Rules',
    weeksShort: 'Wks 1–3',
    weeksHeader: 'WEEKS 1–3 · FOUNDATION',
    releaseBadge: 'Release 1 Core',
    title: 'Knowledge Centre, Content Admin & Rules Library',
    desc: 'Establish Supabase + PostgreSQL multi-role authentication, version-controlled WT, ATU, and Kukkiwon rulebooks (title, issuing org, effective date, superseded status), and multilingual content administration for English, Urdu, and Arabic.',
    tags: ['Supabase Auth', 'Versioned Rules', 'Audit Logs'],
  },
  {
    id: 2,
    label: 'Phase 2 · Poomsae Academy',
    weeksShort: 'Wks 4–6',
    weeksHeader: 'WEEKS 4–6 · FORMS',
    releaseBadge: 'Release 1 Core',
    title: 'Poomsae Academy & Learning Progress',
    desc: 'Deliver structured lessons for Taegeuk 1–8 and Black-Belt Poomsae (Koryo through Ilyeo) with slow-motion breakdowns, Korean terminology, belt-level quizzes, and Athlete Digital Passport tracking.',
    tags: ['Taegeuk 1–8', '9 Dan Forms', 'Progress Tracking'],
  },
  {
    id: 3,
    label: 'Phase 3 · Kyorugi Academy',
    weeksShort: 'Wks 7–9',
    weeksHeader: 'WEEKS 7–9 · SPARRING',
    releaseBadge: 'Release 1 Core',
    title: 'Kyorugi Technical Training Academy',
    desc: 'Build basic and advanced kick libraries, footwork drills, tactical ring-control modules, conditioning plans, and match performance review tools.',
    tags: ['Kicks & Footwork', 'Tactical Drills', 'Conditioning'],
  },
  {
    id: 4,
    label: 'Phase 4 · Kukkiwon Dan Prep',
    weeksShort: 'Wks 10–11',
    weeksHeader: 'WEEKS 10–11 · PROMOTION',
    releaseBadge: 'Release 2 Credential Prep',
    title: 'Kukkiwon Dan Preparation & Examiner Workflows',
    desc: 'Launch 1st–9th Dan preparation pathways, eligibility checklists, Korean theory examinations, examiner scoring sheets (3rd/2nd/1st Class), and QR-verified authorized certificate tracking.',
    tags: ['1st–9th Dan Prep', 'Examiner Sheets', 'QR Verification'],
  },
  {
    id: 5,
    label: 'Phase 5 · International Referee',
    weeksShort: 'Wks 12–13',
    weeksHeader: 'WEEKS 12–13 · OFFICIATING',
    releaseBadge: 'Release 2 Officiating',
    title: 'International Referee Academy',
    desc: 'Separate Kyorugi and Poomsae referee tracks aligned with WT and ATU standards featuring decision-point video pauses, hand-signal selection, IVR protest workflows, and expert-reviewed rule citations.',
    tags: ['Kyorugi & Poomsae', 'IVR Scenarios', 'Rule Citations'],
  },
  {
    id: 6,
    label: 'Phase 6 · PSS / KP&P K2 Sim',
    weeksShort: 'Wks 14–15',
    weeksHeader: 'WEEKS 14–15 · SIMULATION',
    releaseBadge: 'Release 2 Simulation',
    title: 'PSS / KP&P K2 Education & Independent Simulator',
    desc: 'Interactive electronic protector simulator covering hogu, headgear, foot sensors, mock referee tablet, and live scoreboard without unauthorized hardware connections.',
    tags: ['Mock Referee Tablet', 'Scoring Zones', 'Test Cases'],
  },
  {
    id: 7,
    label: 'Phase 7 · 3D Virtual TKD Arena',
    weeksShort: 'Wks 16–22',
    weeksHeader: 'WEEKS 16–22 · 3D ARENA',
    releaseBadge: 'Release 3 Spatial 3D',
    title: '3D Virtual Taekwondo & Competition Arena',
    desc: 'Three.js and React Three Fiber 3D dojang, animated athletes, AI opponents, tournament brackets, and strictly separated WT Virtual Taekwondo vs. conventional Kyorugi modes.',
    tags: ['Three.js / R3F', 'Virtual TKD Mode', 'AI Opponents'],
  },
  {
    id: 8,
    label: 'Phase 8 · AI, QA & Security',
    weeksShort: 'Wks 23–26',
    weeksHeader: 'WEEKS 23–26 · INTELLIGENCE',
    releaseBadge: 'Release 3 Hardening',
    title: 'AI Integration, QA, Security & Release Prep',
    desc: 'Integrate Gemini AI Knowledge Assistant with strict source-citation guardrails, MediaPipe Pose feedback with confidence scores, child-safety safeguards, and security audits.',
    tags: ['Gemini RAG', 'MediaPipe Pose', 'Child-Safety QA'],
  },
];
