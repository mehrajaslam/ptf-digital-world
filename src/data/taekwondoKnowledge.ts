export interface DanPromotionReq {
  target: string;
  waitingPeriod: string;
  minAge: string;
  notes: string;
}

export const KUKKIWON_TCON_REQUIREMENTS: DanPromotionReq[] = [
  {
    target: '1st Dan / Poom',
    waitingPeriod: '1st Geup (typically 6 months)',
    minAge: '15+ yrs (Poom if < 15)',
    notes: 'Basic Taegeuk 1–8 mastery, Koryo readiness & Korean terminology.',
  },
  {
    target: '2nd Dan',
    waitingPeriod: '1 year from 1st Dan',
    minAge: '16+ yrs',
    notes: 'Koryo & Keumgang mastery, sparring & breaking fundamentals.',
  },
  {
    target: '3rd Dan',
    waitingPeriod: '2 years from 2nd Dan',
    minAge: '18+ yrs',
    notes: 'Taebaek mastery, intermediate technical & tactical proficiency.',
  },
  {
    target: '4th Dan',
    waitingPeriod: '3 years from 3rd Dan',
    minAge: '21+ yrs',
    notes: 'Pyongwon mastery; eligible for Kukkiwon 3rd Class Examiner course.',
  },
  {
    target: '5th Dan',
    waitingPeriod: '4 years from 4th Dan',
    minAge: '25+ yrs',
    notes: 'Sipjin mastery; senior instructional & thesis requirements.',
  },
];

export const KYORUGI_SCORING_POINTS = [
  { points: '1 pt', action: 'Valid punch to trunk protector (Hogu) or Gam-jeom penalty awarded to opponent' },
  { points: '2 pts', action: 'Valid kick to trunk protector (Hogu) meeting PSS PSI threshold' },
  { points: '3 pts', action: 'Valid kick to the head protector' },
  { points: '4 pts', action: 'Valid turning / spinning kick to the trunk protector' },
  { points: '5 pts', action: 'Valid turning / spinning kick to the head protector' },
];

export const KYORUGI_TIEBREAKERS = [
  '1. Most points scored by turning or spinning kick in that round',
  '2. Higher number of technical points scored',
  '3. Higher number of registered hits by the Protector and Scoring System (PSS)',
  '4. Superiority decision by the center referee and judges',
];

export const OLYMPIC_WEIGHT_DIVISIONS = {
  men: ['Under 58 kg', 'Under 68 kg', 'Under 80 kg', 'Over 80 kg'],
  women: ['Under 49 kg', 'Under 57 kg', 'Under 67 kg', 'Over 67 kg'],
};

export const VIRTUAL_TKD_SPECS = [
  {
    label: 'Match Format',
    value: 'Best-of-3 Rounds · 60s / Round',
    detail: 'Non-contact avatar combat governed by May 2025 WT Virtual Taekwondo regulations.',
  },
  {
    label: 'Health Bar (Power Bar)',
    value: '1,000 HP Starting Pool',
    detail: 'Win round by depleting opponent to 0 HP (KO) or holding superior remaining HP at 00:00.',
  },
  {
    label: 'Motion Tracking',
    value: 'Refract AXIS + VR Headset',
    detail: 'Real-time limb sensors map kicks, blocks & footwork; stun meter locks opponent on burst.',
  },
  {
    label: 'Technical Officiating',
    value: 'WT Match Operator (MO)',
    detail: 'Certified MOs (Rome, Muju, Singapore hubs) manage calibration, network & technical pauses.',
  },
];

export const IR_IVR_PROTOCOL = [
  {
    title: 'Coach Protest Card & Quota',
    detail:
      'Each corner holds 1 physical protest card (Blue/Red). Coach retains the card if the video jury upholds the protest, and loses it for the rest of the match if rejected.',
  },
  {
    title: '30-Second Mat Throw Window',
    detail:
      'Coach must throw the protest card onto the mat and signal the challenge within 30 seconds of the disputed action.',
  },
  {
    title: 'Reviewable Actions',
    detail:
      'Unassigned PSS or technical points, Gam-jeom penalty errors, boundary-line crossings, and round clock/timing discrepancies.',
  },
  {
    title: 'ATU Refresher & Selection',
    detail:
      'Asian Taekwondo Union seminars calibrate WT IRs across Kyorugi, Poomsae, and Para tracks for continental championship selection.',
  },
];
