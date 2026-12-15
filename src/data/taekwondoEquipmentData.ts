export type GearShapeKind =
  | 'dobok'
  | 'hogu-chong'
  | 'kick-paddle'
  | 'headgear-volt'
  | 'shin-guard'
  | 'hogu-hong'
  | 'e-foot-sock'
  | 'sparring-glove'
  | 'forearm-guard'
  | 'poomsae-belt'
  | 'headgear-navy'
  | 'break-board';

export type GearSpecIconKind =
  | 'shield'
  | 'sensor'
  | 'fabric'
  | 'airflow'
  | 'strap'
  | 'acoustic'
  | 'foam'
  | 'weave';

export interface GearThemeTokens {
  bgA: string;
  bgB: string;
  bgDeep: string;
  glow: string;
  ink: string;
  sub: string;
  esp: string;
  gold: string;
  burnt: string;
  tip: string;
  pale: string;
  sh: string;
  disc: string;
  keyInk: string;
  hexS: string;
}

export interface GearFeatureSpec {
  title: string;
  subtitle: string;
  icon: GearSpecIconKind;
}

export interface TaekwondoEquipmentItem {
  key: string;
  name: string;
  modelName: string;
  category: string;
  discipline: string;
  shape: GearShapeKind;
  isNew: boolean;
  priceUsd: number;
  pointsReward: number;
  descriptionLine1: string;
  descriptionLine2: string;
  specs: [GearFeatureSpec, GearFeatureSpec, GearFeatureSpec];
  theme: GearThemeTokens;
}

export const START_EQUIPMENT_INDEX = 5; // Ember · Hong Hogu (matches initial #EC8961 hero theme)

export const EQUIPMENT_THEMES: Record<string, GearThemeTokens> = {
  glacier: {
    bgA: '#9AA8BD',
    bgB: '#E2E8F1',
    bgDeep: '#6F7F99',
    glow: '#F2F6FB',
    ink: '#1E2A44',
    sub: '#3E4E6A',
    esp: '#1E2A44',
    gold: '#A9C3E6',
    burnt: '#5E7690',
    tip: '#7FA6D6',
    pale: '#EEF2F8',
    sh: '#1E2A44',
    disc: '#EAF0F7',
    keyInk: '#1E2A44',
    hexS: '#1E2A44',
  },
  aqua: {
    bgA: '#7DB4D6',
    bgB: '#DDEFF8',
    bgDeep: '#4C8DB8',
    glow: '#F0FAFF',
    ink: '#12304A',
    sub: '#2D5470',
    esp: '#12304A',
    gold: '#6FE0DE',
    burnt: '#1E6E74',
    tip: '#3CC1C0',
    pale: '#EAF6FC',
    sh: '#12304A',
    disc: '#E6F4FA',
    keyInk: '#12304A',
    hexS: '#12304A',
  },
  olive: {
    bgA: '#BFAF78',
    bgB: '#EFE6C6',
    bgDeep: '#9A8A50',
    glow: '#FBF6E2',
    ink: '#33300F',
    sub: '#57532A',
    esp: '#33300F',
    gold: '#D9D08A',
    burnt: '#5F6A2E',
    tip: '#A3B04E',
    pale: '#F8F3DE',
    sh: '#3D3510',
    disc: '#F3EEDB',
    keyInk: '#33300F',
    hexS: '#33300F',
  },
  volt: {
    bgA: '#2B2D2A',
    bgB: '#4A4D47',
    bgDeep: '#1A1B19',
    glow: '#5E625A',
    ink: '#F1F0E6',
    sub: '#B9BBAE',
    esp: '#1E1E1E',
    gold: '#C8F04A',
    burnt: '#C8F04A',
    tip: '#C8F04A',
    pale: '#E4F5A8',
    sh: '#000000',
    disc: '#ECEDE6',
    keyInk: '#1E1E1E',
    hexS: '#C8F04A',
  },
  sandstone: {
    bgA: '#D2A47A',
    bgB: '#F4DEC4',
    bgDeep: '#B07E52',
    glow: '#FFF0DE',
    ink: '#3B2416',
    sub: '#6A4630',
    esp: '#3B2416',
    gold: '#E8BE8C',
    burnt: '#7A4A2A',
    tip: '#C98A55',
    pale: '#FBEBDA',
    sh: '#5A3418',
    disc: '#F6ECE2',
    keyInk: '#3B2416',
    hexS: '#3B2416',
  },
  ember: {
    bgA: '#EC8961',
    bgB: '#FBCDAA',
    bgDeep: '#CD5C34',
    glow: '#FFE2C8',
    ink: '#2A1A14',
    sub: '#5A3426',
    esp: '#3A1D0E',
    gold: '#F6A35C',
    burnt: '#C2461A',
    tip: '#FF8A3C',
    pale: '#FCE4D4',
    sh: '#78280E',
    disc: '#F4E9E2',
    keyInk: '#2A1A14',
    hexS: '#3A1D0E',
  },
  coral: {
    bgA: '#E9705F',
    bgB: '#FCCBC0',
    bgDeep: '#C94A3C',
    glow: '#FFE4DC',
    ink: '#4A1410',
    sub: '#7A2C24',
    esp: '#4A1410',
    gold: '#FF9C88',
    burnt: '#B8322A',
    tip: '#FF6F5B',
    pale: '#FDE3DC',
    sh: '#7A1E14',
    disc: '#FAEAE6',
    keyInk: '#4A1410',
    hexS: '#4A1410',
  },
  rose: {
    bgA: '#E99CB1',
    bgB: '#FBDDE6',
    bgDeep: '#CC6F8A',
    glow: '#FFF0F4',
    ink: '#4A1626',
    sub: '#7A3A4E',
    esp: '#4A1626',
    gold: '#F7A9BE',
    burnt: '#D0607A',
    tip: '#E57D98',
    pale: '#FDEAF0',
    sh: '#6E2238',
    disc: '#FBEFF3',
    keyInk: '#4A1626',
    hexS: '#4A1626',
  },
  burgundy: {
    bgA: '#B5586B',
    bgB: '#EDB5C0',
    bgDeep: '#8E3446',
    glow: '#F8DDE3',
    ink: '#3A0E18',
    sub: '#5E2232',
    esp: '#3A0E18',
    gold: '#F3C3C8',
    burnt: '#6E1F2E',
    tip: '#D9707F',
    pale: '#F6DCE1',
    sh: '#4A0E1C',
    disc: '#F6E8EB',
    keyInk: '#3A0E18',
    hexS: '#3A0E18',
  },
  lavender: {
    bgA: '#AA97DD',
    bgB: '#E8DFF8',
    bgDeep: '#8670C4',
    glow: '#F6F1FF',
    ink: '#2A1E52',
    sub: '#4C3E7A',
    esp: '#2A1E52',
    gold: '#C9B8F2',
    burnt: '#6A4FB8',
    tip: '#9A80E0',
    pale: '#F1ECFC',
    sh: '#2A1E52',
    disc: '#F1ECFA',
    keyInk: '#2A1E52',
    hexS: '#2A1E52',
  },
  navy: {
    bgA: '#22305E',
    bgB: '#3E5191',
    bgDeep: '#141D3E',
    glow: '#5468A8',
    ink: '#F4EFE2',
    sub: '#B9C0D8',
    esp: '#1D2C5A',
    gold: '#F4C430',
    burnt: '#F4C430',
    tip: '#F4C430',
    pale: '#F4D35E',
    sh: '#05091A',
    disc: '#E9ECF4',
    keyInk: '#1D2C5A',
    hexS: '#F4C430',
  },
  panda: {
    bgA: '#A9A9A9',
    bgB: '#EFEFEF',
    bgDeep: '#858585',
    glow: '#FFFFFF',
    ink: '#151515',
    sub: '#444444',
    esp: '#151515',
    gold: '#E6E6E6',
    burnt: '#151515',
    tip: '#5A5A5A',
    pale: '#F4F4F4',
    sh: '#111111',
    disc: '#F2F2F2',
    keyInk: '#151515',
    hexS: '#151515',
  },
};

export const TAEKWONDO_EQUIPMENT: TaekwondoEquipmentItem[] = [
  {
    key: 'glacier',
    name: 'Glacier',
    modelName: 'Dobok Pro',
    category: 'DOJANG GEAR',
    discipline: 'WT UNIFORM',
    shape: 'dobok',
    isNew: false,
    priceUsd: 118,
    pointsReward: 120,
    descriptionLine1: 'Featherlight diamond-ribbed poly-cotton WT dobok.',
    descriptionLine2: 'Tailored for crisp snap in forms and unconstrained high kicks.',
    specs: [
      { title: 'Ribbed diamond weave', subtitle: 'FABRIC', icon: 'fabric' },
      { title: 'Underarm mesh vent', subtitle: 'AIRFLOW', icon: 'airflow' },
      { title: 'Kukkiwon V-collar', subtitle: 'DAN CUT', icon: 'weave' },
    ],
    theme: EQUIPMENT_THEMES.glacier,
  },
  {
    key: 'aqua',
    name: 'Aqua',
    modelName: 'Aero Hogu',
    category: 'DOJANG GEAR',
    discipline: 'CHONG PSS',
    shape: 'hogu-chong',
    isNew: true,
    priceUsd: 165,
    pointsReward: 165,
    descriptionLine1: 'Chong blue electronic chest protector with piezo zone grid.',
    descriptionLine2: 'Engineered for KP&P K2 & Daedo Gen-2 tournament scoring.',
    specs: [
      { title: 'Piezo sensor grid', subtitle: 'KP&P K2', icon: 'sensor' },
      { title: 'Dual-density EVA', subtitle: 'IMPACT', icon: 'foam' },
      { title: 'Quick-lace harness', subtitle: 'FIT', icon: 'strap' },
    ],
    theme: EQUIPMENT_THEMES.aqua,
  },
  {
    key: 'olive',
    name: 'Olive',
    modelName: 'Kick Paddle',
    category: 'DOJANG GEAR',
    discipline: 'TARGET PAD',
    shape: 'kick-paddle',
    isNew: false,
    priceUsd: 42,
    pointsReward: 60,
    descriptionLine1: 'Double-leaf acoustic clapper target paddle for speed drills.',
    descriptionLine2: 'Delivers sharp snap feedback on Dollyo and Dwi Huryeo Chagi.',
    specs: [
      { title: 'Acoustic snap core', subtitle: 'FEEDBACK', icon: 'acoustic' },
      { title: 'Reinforced PU shell', subtitle: 'DURABLE', icon: 'shield' },
      { title: 'Woven wrist loop', subtitle: 'GRIP', icon: 'strap' },
    ],
    theme: EQUIPMENT_THEMES.olive,
  },
  {
    key: 'volt',
    name: 'Volt',
    modelName: 'E-Headgear',
    category: 'DOJANG GEAR',
    discipline: 'SENSOR SHELL',
    shape: 'headgear-volt',
    isNew: false,
    priceUsd: 138,
    pointsReward: 140,
    descriptionLine1: '360-degree dipped-foam head guard with crown & temple sensors.',
    descriptionLine2: 'Built for high-visibility Kyorugi head-contact accuracy.',
    specs: [
      { title: 'Molded EVA shell', subtitle: 'SHOCK', icon: 'foam' },
      { title: 'Full-ear airflow ports', subtitle: 'COOLING', icon: 'airflow' },
      { title: 'Velcro chin lock', subtitle: 'SECURE', icon: 'strap' },
    ],
    theme: EQUIPMENT_THEMES.volt,
  },
  {
    key: 'sandstone',
    name: 'Sandstone',
    modelName: 'Shin Guard',
    category: 'DOJANG GEAR',
    discipline: 'LIMB ARMOR',
    shape: 'shin-guard',
    isNew: false,
    priceUsd: 54,
    pointsReward: 75,
    descriptionLine1: 'Anatomically curved tibia & instep guard with TPU strike ridge.',
    descriptionLine2: 'Absorbs heavy clashes cleanly during full-contact exchanges.',
    specs: [
      { title: 'Contoured TPU spine', subtitle: 'SHIELD', icon: 'shield' },
      { title: 'Compression sleeve', subtitle: 'WRAP', icon: 'fabric' },
      { title: 'Ankle bridge flex', subtitle: 'AGILITY', icon: 'foam' },
    ],
    theme: EQUIPMENT_THEMES.sandstone,
  },
  {
    key: 'ember',
    name: 'Ember',
    modelName: 'Hong Hogu',
    category: 'DOJANG GEAR',
    discipline: 'KYORUGI',
    shape: 'hogu-hong',
    isNew: false,
    priceUsd: 140,
    pointsReward: 140,
    descriptionLine1: 'Electronic trunk armor calibrated for WT Kyorugi rings.',
    descriptionLine2: 'Built for clean scoring response and high-impact exchanges.',
    specs: [
      { title: 'E-sensor chest matrix', subtitle: 'SCORING', icon: 'sensor' },
      { title: 'Shock-absorbing EVA', subtitle: 'ARMOR', icon: 'foam' },
      { title: 'WT harness straps', subtitle: 'OFFICIAL', icon: 'strap' },
    ],
    theme: EQUIPMENT_THEMES.ember,
  },
  {
    key: 'coral',
    name: 'Coral',
    modelName: 'E-Foot Sock',
    category: 'DOJANG GEAR',
    discipline: 'PSS FOOT',
    shape: 'e-foot-sock',
    isNew: true,
    priceUsd: 96,
    pointsReward: 110,
    descriptionLine1: 'RFID transmitter instep sock calibrated for electronic hogus.',
    descriptionLine2: 'Exposed heel and toe ports keep pivot traction sharp on mats.',
    specs: [
      { title: '11-zone RFID layout', subtitle: 'SENSORS', icon: 'sensor' },
      { title: 'Open heel & toe grip', subtitle: 'TRACTION', icon: 'fabric' },
      { title: 'Neoprene arch lock', subtitle: 'STABLE', icon: 'strap' },
    ],
    theme: EQUIPMENT_THEMES.coral,
  },
  {
    key: 'rose',
    name: 'Rose',
    modelName: 'Spar Glove',
    category: 'DOJANG GEAR',
    discipline: 'HAND ARMOR',
    shape: 'sparring-glove',
    isNew: true,
    priceUsd: 48,
    pointsReward: 70,
    descriptionLine1: 'WT regulation open-palm hand protector with finger loops.',
    descriptionLine2: 'Guards knuckles on legal torso punches without wrist bulk.',
    specs: [
      { title: 'Padded knuckle bar', subtitle: 'IMPACT', icon: 'foam' },
      { title: 'Half-finger venting', subtitle: 'VENT', icon: 'airflow' },
      { title: 'Double wrist wrap', subtitle: 'SUPPORT', icon: 'strap' },
    ],
    theme: EQUIPMENT_THEMES.rose,
  },
  {
    key: 'burgundy',
    name: 'Burgundy',
    modelName: 'Arm Shield',
    category: 'DOJANG GEAR',
    discipline: 'FOREARM',
    shape: 'forearm-guard',
    isNew: false,
    priceUsd: 49,
    pointsReward: 70,
    descriptionLine1: 'High-density forearm blocker shaped for ulna impact defense.',
    descriptionLine2: 'Twin non-slip bands lock firmly through fast combinations.',
    specs: [
      { title: 'Dense EVA ridge', subtitle: 'BLOCK', icon: 'shield' },
      { title: 'Dual hook-loop bands', subtitle: 'LOCK', icon: 'strap' },
      { title: 'Curved ulna profile', subtitle: 'FIT', icon: 'foam' },
    ],
    theme: EQUIPMENT_THEMES.burgundy,
  },
  {
    key: 'lavender',
    name: 'Lavender',
    modelName: 'Master Belt',
    category: 'DOJANG GEAR',
    discipline: 'POOMSAE DAN',
    shape: 'poomsae-belt',
    isNew: false,
    priceUsd: 68,
    pointsReward: 95,
    descriptionLine1: 'Heavyweight 10-row stitched black belt with satin Dan bars.',
    descriptionLine2: 'Holds an authentic Kukkiwon ceremony knot without fraying.',
    specs: [
      { title: '10-row lock stitch', subtitle: 'TENSILE', icon: 'weave' },
      { title: '4.5cm WT competition', subtitle: 'WIDTH', icon: 'fabric' },
      { title: 'Gold Dan stripe trim', subtitle: 'RANK', icon: 'shield' },
    ],
    theme: EQUIPMENT_THEMES.lavender,
  },
  {
    key: 'navy',
    name: 'Navy',
    modelName: 'Chong Guard',
    category: 'DOJANG GEAR',
    discipline: 'E-HEAD',
    shape: 'headgear-navy',
    isNew: false,
    priceUsd: 148,
    pointsReward: 150,
    descriptionLine1: 'Deep Chong tournament headgear with integrated proximity mesh.',
    descriptionLine2: 'Balances lightweight neck agility and jaw protection.',
    specs: [
      { title: 'Head-contact mesh', subtitle: 'E-HEAD', icon: 'sensor' },
      { title: 'Ribbed crown vents', subtitle: 'AIRFLOW', icon: 'airflow' },
      { title: 'Contoured jaw pad', subtitle: 'SAFETY', icon: 'foam' },
    ],
    theme: EQUIPMENT_THEMES.navy,
  },
  {
    key: 'panda',
    name: 'Panda',
    modelName: 'Break Board',
    category: 'DOJANG GEAR',
    discipline: 'GYEOKPA',
    shape: 'break-board',
    isNew: true,
    priceUsd: 38,
    pointsReward: 55,
    descriptionLine1: 'Interlocking ABS rebreakable board calibrated for Dan testing.',
    descriptionLine2: 'EVA foam grip edge protects holders during power & speed breaks.',
    specs: [
      { title: 'Precision tongue-slot', subtitle: 'SNAP', icon: 'acoustic' },
      { title: 'High-impact polymer', subtitle: 'REUSABLE', icon: 'shield' },
      { title: 'EVA holder bumper', subtitle: 'GRIP', icon: 'foam' },
    ],
    theme: EQUIPMENT_THEMES.panda,
  },
];

export const DOBOK_SIZE_CHART = [
  { size: '140 cm', heightRange: '131 – 140 cm', division: 'Cadet / Youth' },
  { size: '160 cm', heightRange: '151 – 160 cm', division: 'Junior / Fly' },
  { size: '170 cm', heightRange: '161 – 170 cm', division: 'Senior Feather' },
  { size: '180 cm', heightRange: '171 – 180 cm', division: 'Senior Welter' },
  { size: '190 cm', heightRange: '181 – 190 cm', division: 'Senior Heavy' },
];

export const HOGU_SIZE_CHART = [
  { size: 'Size 1 (XS)', weightKg: '35 – 45 kg', division: 'Cadet' },
  { size: 'Size 2 (S)', weightKg: '46 – 56 kg', division: 'Fin / Fly' },
  { size: 'Size 3 (M)', weightKg: '57 – 68 kg', division: 'Bantam / Feather' },
  { size: 'Size 4 (L)', weightKg: '69 – 80 kg', division: 'Welter / Middle' },
  { size: 'Size 5 (XL)', weightKg: '80+ kg', division: 'Heavyweight' },
];
