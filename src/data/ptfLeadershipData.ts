export interface PtfPrincipalHead {
  id: string;
  name: string;
  designation: string;
  shortBadge: string;
  term: string;
  portfolio: string;
  image: string;
  sourceUrl: string;
}

export interface PtfExecutiveGroup {
  role: string;
  members: string[];
}

export const PTF_PRINCIPAL_HEADS: PtfPrincipalHead[] = [
  {
    id: 'chairman-raja-waseem',
    name: 'Lt. Col. (R) Raja Waseem Ahmed',
    designation: 'Chairman, Pakistan Taekwondo Federation',
    shortBadge: 'Chairman',
    term: '2026–2030 · ATU Council Member',
    portfolio:
      'Chairs strategic international diplomacy with World Taekwondo and Asian Taekwondo Union, continental hosting bids, and national federation oversight.',
    image: '/images/ptf/leadership/chairman-raja-waseem.jpg',
    sourceUrl:
      'https://pakistantaekwondo.com/2026/04/30/elected-office-bearers-pakistan-taekwondo-federation-ptf/',
  },
  {
    id: 'president-col-nabeel',
    name: 'Col. Nabeel Ahmed Rana',
    designation: 'President, Pakistan Taekwondo Federation',
    shortBadge: 'President',
    term: 'Elected Jan 2026 · 2026–2030',
    portfolio:
      'Chief elected executive steering national Taekwondo operations, Army/provincial unit coordination, high-performance camps, and international team delegations.',
    image: '/images/ptf/leadership/president-col-nabeel.jpg',
    sourceUrl:
      'https://pakistantaekwondo.com/2026/04/30/elected-office-bearers-pakistan-taekwondo-federation-ptf/',
  },
  {
    id: 'ceo-omer-saeed',
    name: 'Mr. Omer Saeed',
    designation: 'Chief Executive Officer (CEO), PTF',
    shortBadge: 'Chief Executive Officer',
    term: '2026–2030 · Executive Board',
    portfolio:
      'Directs commercial partnerships, WT G-ranked event delivery in Pakistan, digital federation modernization, and sponsor governance.',
    image: '/images/ptf/leadership/ceo-omer-saeed.jpg',
    sourceUrl:
      'https://pakistantaekwondo.com/2026/04/30/elected-office-bearers-pakistan-taekwondo-federation-ptf/',
  },
  {
    id: 'sg-najia-rasool',
    name: 'Ms. Najia Rasool',
    designation: 'Secretary General, Pakistan Taekwondo Federation',
    shortBadge: 'Secretary General',
    term: '2026–2030 · Secretariat',
    portfolio:
      'Leads PTF Secretariat administration, Pakistan Sports Board & POA compliance, Women Wing leadership, and official athlete/team registrations.',
    image: '/images/ptf/leadership/sg-najia-rasool.jpg',
    sourceUrl:
      'https://pakistantaekwondo.com/2026/04/30/elected-office-bearers-pakistan-taekwondo-federation-ptf/',
  },
  {
    id: 'finance-dr-izhar-ul-haq',
    name: 'Dr. Izhar ul Haq',
    designation: 'Secretary Finance, Pakistan Taekwondo Federation',
    shortBadge: 'Secretary Finance',
    term: '2026–2030 · Treasury & Audit',
    portfolio:
      'Manages statutory audit reporting, international championship budgeting, athlete grants, and provincial association financial compliance.',
    image: '/images/ptf/leadership/finance-dr-izhar-ul-haq.jpg',
    sourceUrl:
      'https://pakistantaekwondo.com/2026/04/30/elected-office-bearers-pakistan-taekwondo-federation-ptf/',
  },
];

export const PTF_ELECTION_COUNCIL_IMAGE =
  '/images/ptf/leadership/election-council-2026.jpg';

export const PTF_EXECUTIVE_ROSTER: PtfExecutiveGroup[] = [
  {
    role: 'Senior Vice President (SVP)',
    members: ['Mr. Murtaza Hassan Bangash'],
  },
  {
    role: 'Vice Presidents (VPs)',
    members: [
      'Mr. Kamran Qamar Qureshi',
      'Mr. Mehmood ul Hasan',
      'Mr. Ahmad Bilal',
      'Ms. Saba Shamim',
      'Mr. Aun Abbas',
    ],
  },
  {
    role: 'Deputy Secretaries',
    members: ['Ms. Majida Hameed', 'Mr. Talha Junaid', 'Mr. Nisar Ahmad'],
  },
  {
    role: 'Technical Commissions',
    members: [
      'Referee Commission: Mr. Murtaza Bangash, Mr. Khurram Rasheed Khan',
      'Coach Association: Mr. Mohammad Hanif, Mr. Fasihuddin',
      'Athlete Commission: Mr. Abu Bakar, Ms. Fatima',
    ],
  },
  {
    role: 'Executive Council Members',
    members: [
      'Mr. Faraz Usman',
      'Mr. Khaldoon Raja',
      'Ms. Sunita Ashraf',
      'Mr. Aziz ul Hasan',
      'Mr. Syed Mehmood Shah',
      'Mr. Zubair Macha',
      'Mr. Jalal Haider',
      'Mr. Nazakat Hussain',
      'Ms. Lubna Safeer',
      'Mr. Syed Sadaqat Shah',
      'Mr. Qayum Changezi',
      'Mr. Naimat Ali Awan',
    ],
  },
];
