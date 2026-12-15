import { ATHLETES, AthleteRecord } from './ptfData';

export type SexCode = 'male' | 'female';

export interface RankOption {
  id: string;
  label: string;
  korean: string;
  order: number; // 1..19 (10th Geup = 1, ..., 1st Geup = 10, 1st Dan/Poom = 11, ..., 9th Dan = 19)
  tierType: 'geup' | 'poom' | 'dan';
  danLevel: number; // 0 for geup, 1..9 for poom/dan
  beltClass: string;
  stripeClass?: string;
}

export const KUKKIWON_RANK_OPTIONS: RankOption[] = [
  { id: 'geup-10', label: '10th Geup (White)', korean: '10급 흰띠', order: 1, tierType: 'geup', danLevel: 0, beltClass: 'bg-[#ECE6DA] text-[#1C1C19]' },
  { id: 'geup-8', label: '8th Geup (Yellow)', korean: '8급 노란띠', order: 3, tierType: 'geup', danLevel: 0, beltClass: 'bg-[#E0C04A] text-[#1C1C19]' },
  { id: 'geup-6', label: '6th Geup (Green)', korean: '6급 초록띠', order: 5, tierType: 'geup', danLevel: 0, beltClass: 'bg-[#2E7D32] text-white' },
  { id: 'geup-4', label: '4th Geup (Blue)', korean: '4급 파란띠', order: 7, tierType: 'geup', danLevel: 0, beltClass: 'bg-[#005998] text-white' },
  { id: 'geup-2', label: '2nd Geup (Red)', korean: '2급 빨간띠', order: 9, tierType: 'geup', danLevel: 0, beltClass: 'bg-[#B71C1C] text-white' },
  { id: 'geup-1', label: '1st Geup (Red/Black)', korean: '1급 품준비', order: 10, tierType: 'geup', danLevel: 0, beltClass: 'bg-[#903F00] text-white' },
  { id: 'poom-1', label: '1st Poom', korean: '1품', order: 11, tierType: 'poom', danLevel: 1, beltClass: 'bg-[#1C1C19] text-white', stripeClass: 'border-b-4 border-[#B71C1C]' },
  { id: 'poom-2', label: '2nd Poom', korean: '2품', order: 12, tierType: 'poom', danLevel: 2, beltClass: 'bg-[#1C1C19] text-white', stripeClass: 'border-b-4 border-[#B71C1C]' },
  { id: 'poom-3', label: '3rd Poom', korean: '3품', order: 13, tierType: 'poom', danLevel: 3, beltClass: 'bg-[#1C1C19] text-white', stripeClass: 'border-b-4 border-[#B71C1C]' },
  { id: 'dan-1', label: '1st Dan', korean: '1단', order: 11, tierType: 'dan', danLevel: 1, beltClass: 'bg-[#1C1C19] text-white' },
  { id: 'dan-2', label: '2nd Dan', korean: '2단', order: 12, tierType: 'dan', danLevel: 2, beltClass: 'bg-[#1C1C19] text-white' },
  { id: 'dan-3', label: '3rd Dan', korean: '3단', order: 13, tierType: 'dan', danLevel: 3, beltClass: 'bg-[#1C1C19] text-white' },
  { id: 'dan-4', label: '4th Dan', korean: '4단', order: 14, tierType: 'dan', danLevel: 4, beltClass: 'bg-[#1C1C19] text-white' },
  { id: 'dan-5', label: '5th Dan', korean: '5단', order: 15, tierType: 'dan', danLevel: 5, beltClass: 'bg-[#1C1C19] text-white' },
  { id: 'dan-6', label: '6th Dan', korean: '6단', order: 16, tierType: 'dan', danLevel: 6, beltClass: 'bg-[#1C1C19] text-white' },
  { id: 'dan-7', label: '7th Dan', korean: '7단', order: 17, tierType: 'dan', danLevel: 7, beltClass: 'bg-[#1C1C19] text-white' },
];

export interface GradingRecord {
  id: string;
  rankId: string;
  rankLabel: string;
  examDate: string; // YYYY-MM-DD
  certificateNumber: string;
  issuingBody: string;
  examinerName: string;
  assessmentNotes: string;
  verifiedStatus: 'authorized-record' | 'preparation-log';
}

export interface WeightLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  eventContext: string;
  hydrationNote: string;
}

export interface AthletePassportProfile {
  id: string;
  fullName: string;
  koreanName: string;
  dob: string; // YYYY-MM-DD
  sex: SexCode;
  nationalityCode: string;
  federation: string;
  club: string;
  city: string;
  discipline: 'Kyorugi' | 'Recognized Poomsae' | 'Freestyle Poomsae' | 'Virtual Taekwondo';
  wtLicenseId: string;
  kukkiwonTconId: string;
  photoDataUrl?: string;
  gradingRecords: GradingRecord[];
  weightLogs: WeightLogEntry[];
  medicalSafeSportDate: string;
  passportSummary: string;
}

export interface WtWeightDivisionResult {
  seniorDivision: string;
  seniorUpperKg: number | null;
  olympicDivision: string;
  olympicUpperKg: number | null;
  marginToCeilingKg: number | null;
}

const SENIOR_DIVISIONS: Record<SexCode, { label: string; minExclusive: number; maxInclusive: number | null }[]> = {
  male: [
    { label: 'Fin (-54 kg)', minExclusive: 0, maxInclusive: 54 },
    { label: 'Fly (-58 kg)', minExclusive: 54, maxInclusive: 58 },
    { label: 'Bantam (-63 kg)', minExclusive: 58, maxInclusive: 63 },
    { label: 'Feather (-68 kg)', minExclusive: 63, maxInclusive: 68 },
    { label: 'Light (-74 kg)', minExclusive: 68, maxInclusive: 74 },
    { label: 'Welter (-80 kg)', minExclusive: 74, maxInclusive: 80 },
    { label: 'Middle (-87 kg)', minExclusive: 80, maxInclusive: 87 },
    { label: 'Heavy (+87 kg)', minExclusive: 87, maxInclusive: null },
  ],
  female: [
    { label: 'Fin (-46 kg)', minExclusive: 0, maxInclusive: 46 },
    { label: 'Fly (-49 kg)', minExclusive: 46, maxInclusive: 49 },
    { label: 'Bantam (-53 kg)', minExclusive: 49, maxInclusive: 53 },
    { label: 'Feather (-57 kg)', minExclusive: 53, maxInclusive: 57 },
    { label: 'Light (-62 kg)', minExclusive: 57, maxInclusive: 62 },
    { label: 'Welter (-67 kg)', minExclusive: 62, maxInclusive: 67 },
    { label: 'Middle (-73 kg)', minExclusive: 67, maxInclusive: 73 },
    { label: 'Heavy (+73 kg)', minExclusive: 73, maxInclusive: null },
  ],
};

const OLYMPIC_DIVISIONS: Record<SexCode, { label: string; maxInclusive: number | null }[]> = {
  male: [
    { label: "Men's -58 kg (Olympic)", maxInclusive: 58 },
    { label: "Men's -68 kg (Olympic)", maxInclusive: 68 },
    { label: "Men's -80 kg (Olympic)", maxInclusive: 80 },
    { label: "Men's +80 kg (Olympic)", maxInclusive: null },
  ],
  female: [
    { label: "Women's -49 kg (Olympic)", maxInclusive: 49 },
    { label: "Women's -57 kg (Olympic)", maxInclusive: 57 },
    { label: "Women's -67 kg (Olympic)", maxInclusive: 67 },
    { label: "Women's +67 kg (Olympic)", maxInclusive: null },
  ],
};

export function resolveWtWeightDivision(weightKg: number, sex: SexCode): WtWeightDivisionResult {
  const safeWeight = Number.isFinite(weightKg) && weightKg > 0 ? weightKg : 65;
  const seniorList = SENIOR_DIVISIONS[sex];
  const senior =
    seniorList.find((d) => d.maxInclusive === null || safeWeight <= d.maxInclusive) ??
    seniorList[seniorList.length - 1];

  const olyList = OLYMPIC_DIVISIONS[sex];
  const olympic =
    olyList.find((d) => d.maxInclusive === null || safeWeight <= d.maxInclusive) ??
    olyList[olyList.length - 1];

  return {
    seniorDivision: senior.label,
    seniorUpperKg: senior.maxInclusive,
    olympicDivision: olympic.label,
    olympicUpperKg: olympic.maxInclusive,
    marginToCeilingKg:
      senior.maxInclusive !== null ? Number((senior.maxInclusive - safeWeight).toFixed(1)) : null,
  };
}

export function computeAgeYears(dob: string, refDateStr = '2026-12-14'): number {
  const birth = new Date(dob);
  const ref = new Date(refDateStr);
  if (Number.isNaN(birth.getTime()) || Number.isNaN(ref.getTime())) return 20;
  let age = ref.getFullYear() - birth.getFullYear();
  const m = ref.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && ref.getDate() < birth.getDate())) {
    age -= 1;
  }
  return Math.max(0, age);
}

export interface TconEligibilitySummary {
  currentRankLabel: string;
  currentDanLevel: number;
  nextRankLabel: string;
  requiredWaitYears: number;
  requiredMinAge: number;
  athleteAge: number;
  earliestEligibleDate: string;
  isWaitMet: boolean;
  isAgeMet: boolean;
  statusHeadline: string;
  guidanceDetail: string;
}

const MIN_DAN_AGE: Record<number, number> = {
  1: 15,
  2: 16,
  3: 18,
  4: 21,
  5: 25,
  6: 30,
  7: 36,
};

export function evaluateTconEligibility(profile: AthletePassportProfile): TconEligibilitySummary {
  const athleteAge = computeAgeYears(profile.dob);
  const sorted = [...profile.gradingRecords].sort((a, b) => a.examDate.localeCompare(b.examDate));
  const latest = sorted[sorted.length - 1];
  const currentOpt =
    KUKKIWON_RANK_OPTIONS.find((r) => r.id === latest?.rankId) ?? KUKKIWON_RANK_OPTIONS[0];

  const currentDan = currentOpt.danLevel;
  const targetDan = Math.min(7, currentDan + 1);
  const waitYears = currentDan === 0 ? 0.5 : currentDan; // 1->2 requires 1yr, 2->3 requires 2yr, etc.
  const minAge = MIN_DAN_AGE[targetDan] ?? 15;

  const lastDate = latest?.examDate ? new Date(latest.examDate) : new Date('2026-01-01');
  const eligibleDate = new Date(lastDate);
  if (waitYears < 1) {
    eligibleDate.setMonth(eligibleDate.getMonth() + 6);
  } else {
    eligibleDate.setFullYear(eligibleDate.getFullYear() + waitYears);
  }
  const earliestEligibleDate = Number.isNaN(eligibleDate.getTime())
    ? '2027-06-01'
    : eligibleDate.toISOString().slice(0, 10);

  const todayStr = '2026-12-14';
  const isWaitMet = earliestEligibleDate <= todayStr;
  const isAgeMet = athleteAge >= minAge;

  const targetTitle =
    targetDan === 1 && athleteAge < 15
      ? '1st Poom (Youth Black Belt)'
      : `${targetDan}${targetDan === 1 ? 'st' : targetDan === 2 ? 'nd' : targetDan === 3 ? 'rd' : 'th'} Dan`;

  let statusHeadline = 'Promotion Window Open (Subject to Kukkiwon TCON Exam)';
  if (!isWaitMet && !isAgeMet) {
    statusHeadline = `Awaiting ${waitYears} yr TCON interval & minimum age (${minAge} yrs)`;
  } else if (!isWaitMet) {
    statusHeadline = `Minimum TCON waiting period completes on ${earliestEligibleDate}`;
  } else if (!isAgeMet) {
    statusHeadline = `Minimum Dan age ${minAge} yrs (Poom conversion applies under age 15)`;
  }

  return {
    currentRankLabel: currentOpt.label,
    currentDanLevel: currentDan,
    nextRankLabel: targetTitle,
    requiredWaitYears: waitYears,
    requiredMinAge: minAge,
    athleteAge,
    earliestEligibleDate,
    isWaitMet,
    isAgeMet,
    statusHeadline,
    guidanceDetail:
      targetDan >= 4
        ? '4th Dan+ candidates must also complete written thesis / instructional review & Kukkiwon Examiner eligibility checks.'
        : 'Requires authorized PTF / Kukkiwon promotion board assessment, Poomsae evaluation, and TCON registration.',
  };
}

export function buildVerificationCode(profile: AthletePassportProfile): string {
  const latestRank = profile.gradingRecords[profile.gradingRecords.length - 1]?.rankLabel ?? 'Unranked';
  const raw = `${profile.wtLicenseId}|${profile.kukkiwonTconId}|${profile.fullName}|${latestRank}`;
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `PTF-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}

// Deterministic 21x21 QR-style visual matrix derived from passport hash
export function generateDeterministicQrMatrix(seedText: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing lines
  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  let h = 0x811c9dc5;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      const onTiming = r === 6 || c === 6;
      if (inTopLeft || inTopRight || inBottomLeft || onTiming) continue;
      h ^= (r * 31 + c * 17 + 7) & 0xff;
      h = Math.imul(h, 16777619);
      grid[r][c] = ((h >>> 24) & 1) === 1;
    }
  }

  return grid;
}

export function buildPresetPassportFromAthlete(athlete: AthleteRecord): AthletePassportProfile {
  const isFemale = athlete.division.toLowerCase().includes('women') || athlete.id === 'ayesha-khan' || athlete.id === 'zainab-malik';
  const baseWeight = athlete.division.includes('80')
    ? 79.1
    : athlete.division.includes('68')
    ? 67.4
    : athlete.division.includes('57')
    ? 56.3
    : isFemale
    ? 54.8
    : 66.2;

  const rankMatch = KUKKIWON_RANK_OPTIONS.find((r) =>
    r.label.toLowerCase().includes(athlete.dan.toLowerCase())
  ) ?? KUKKIWON_RANK_OPTIONS[11];

  const records: GradingRecord[] = [
    {
      id: `${athlete.id}-gr-1`,
      rankId: 'dan-1',
      rankLabel: '1st Dan',
      examDate: '2021-06-15',
      certificateNumber: `${athlete.kukkiwonId}-D1`,
      issuingBody: 'Kukkiwon / Pakistan Taekwondo Federation',
      examinerName: 'Master T. Mahmood (Kukkiwon 1st Class)',
      assessmentNotes: 'Taegeuk 1–8 + Koryo, basic breaking & sparring pass',
      verifiedStatus: 'authorized-record',
    },
  ];

  if (rankMatch.danLevel >= 2) {
    records.push({
      id: `${athlete.id}-gr-2`,
      rankId: 'dan-2',
      rankLabel: '2nd Dan',
      examDate: '2022-09-20',
      certificateNumber: `${athlete.kukkiwonId}-D2`,
      issuingBody: 'Kukkiwon / TCON Registry',
      examinerName: 'PTF National Promotion Board',
      assessmentNotes: 'Koryo & Keumgang Poomsae + Kyorugi technical rubric',
      verifiedStatus: 'authorized-record',
    });
  }
  if (rankMatch.danLevel >= 3) {
    records.push({
      id: `${athlete.id}-gr-3`,
      rankId: 'dan-3',
      rankLabel: '3rd Dan',
      examDate: '2024-11-10',
      certificateNumber: `${athlete.kukkiwonId}-D3`,
      issuingBody: 'Kukkiwon / TCON Registry',
      examinerName: 'PTF National Promotion Board',
      assessmentNotes: 'Taebaek mastery, Korean theory & board break verified',
      verifiedStatus: 'authorized-record',
    });
  }
  if (rankMatch.danLevel >= 4) {
    records.push({
      id: `${athlete.id}-gr-4`,
      rankId: 'dan-4',
      rankLabel: '4th Dan',
      examDate: '2025-12-05',
      certificateNumber: athlete.kukkiwonId,
      issuingBody: 'Kukkiwon World Taekwondo Headquarters',
      examinerName: 'International Kukkiwon Panel',
      assessmentNotes: 'Pyongwon Poomsae, 8.46 avg evaluation & examiner readiness',
      verifiedStatus: 'authorized-record',
    });
  }

  return {
    id: athlete.id,
    fullName: athlete.name,
    koreanName: athlete.id === 'hamza-tariq' ? '함자 타리크' : athlete.id === 'ayesha-khan' ? '아예샤 칸' : '자인납 말리크',
    dob: isFemale ? '2003-04-18' : '2001-08-12',
    sex: isFemale ? 'female' : 'male',
    nationalityCode: 'PAK',
    federation: 'Pakistan Taekwondo Federation (PTF)',
    club: athlete.club,
    city: athlete.city,
    discipline: athlete.discipline === 'poomsae' ? 'Recognized Poomsae' : 'Kyorugi',
    wtLicenseId: `PAK-${String(10240 + athlete.rank * 137)}`,
    kukkiwonTconId: athlete.kukkiwonId,
    gradingRecords: records,
    weightLogs: [
      {
        id: `${athlete.id}-w-1`,
        date: '2026-06-10',
        weightKg: Number((baseWeight + 0.9).toFixed(1)),
        eventContext: 'Off-Season Conditioning Check',
        hydrationNote: 'Normal hydration baseline',
      },
      {
        id: `${athlete.id}-w-2`,
        date: '2026-09-14',
        weightKg: Number((baseWeight + 0.4).toFixed(1)),
        eventContext: 'Pre-Camp Official Check',
        hydrationNote: 'Balanced nutrition plan',
      },
      {
        id: `${athlete.id}-w-3`,
        date: '2026-12-08',
        weightKg: baseWeight,
        eventContext: 'National Trials Official Weigh-In',
        hydrationNote: 'Cleared WT competition weigh-in',
      },
    ],
    medicalSafeSportDate: '2026-11-01',
    passportSummary: athlete.passportNotes,
  };
}

export const DEFAULT_PASSPORT_TEMPLATES: AthletePassportProfile[] = ATHLETES.map(
  buildPresetPassportFromAthlete
);
