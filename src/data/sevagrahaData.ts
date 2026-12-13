export type LangCode = 'en' | 'hi' | 'kn';

export interface BhandarItem {
  id: string;
  section: string;
  name: string;
  sanskritSub: string;
  englishTitle: string;
  color: string;
  glowColor: string;
  wing: 'both' | 'sevartha' | 'lokartha';
  tierRule: 'Standard & Certified' | 'Regulated (Level 3 + Certified)' | 'Community Core' | 'Zero-Fee Statutory';
  summary: string;
  highlights: string[];
  integrations: string[];
  safeguards: string[];
  sampleOffer: string;
  sampleRequire: string;
}

export const MULTILINGUAL_COPY: Record<
  LangCode,
  {
    langLabel: string;
    tagline: string;
    heroTitle: string;
    heroSubtitle: string;
    exploreCta: string;
    simulatorCta: string;
    wingsLabel: string;
  }
> = {
  en: {
    langLabel: 'English',
    tagline: 'ONE NATION, ONE APPLICATION • 4ALL SOLUTIONS',
    heroTitle: 'The Living 3D Ecosystem of Service & Commerce',
    heroSubtitle:
      'Every Individual, Community, Institution & Government Body — connected across 12 Bhandars, Sevartha (CIISR) & Lokartha (C-Commerce), mapped from Hamlet/Thanda to the Globe.',
    exploreCta: 'Explore 12 Bhandars in 3D',
    simulatorCta: 'Launch 4ALL Matcher',
    wingsLabel: 'Powered by Bhashini Multilingual Voice & AI',
  },
  hi: {
    langLabel: 'हिन्दी',
    tagline: 'एक राष्ट्र, एक एप्लिकेशन • 4ALL समाधान',
    heroTitle: 'सेवा और वाणिज्य का जीवंत 3D पारिस्थितिकी तंत्र',
    heroSubtitle:
      'प्रत्येक व्यक्ति, समुदाय, संस्था और सरकारी निकाय — 12 भंडारों, सेवार्थ (CIISR) और लोकार्थ (C-Commerce) में जुड़े, ग्राम/तांडा से वैश्विक स्तर तक मानचित्रित।',
    exploreCta: '3D में 12 भंडार देखें',
    simulatorCta: '4ALL मैचर खोलें',
    wingsLabel: 'भाषिणी बहुभाषी वॉइस और AI द्वारा संचालित',
  },
  kn: {
    langLabel: 'ಕನ್ನಡ',
    tagline: 'ಒಂದು ರಾಷ್ಟ್ರ, ಒಂದು ಅಪ್ಲಿಕೇಶನ್ • 4ALL ಪರಿಹಾರಗಳು',
    heroTitle: 'ಸೇವೆ ಮತ್ತು ವಾಣಿಜ್ಯದ ಜೀವಂತ 3D ಪರಿಸರ ವ್ಯವಸ್ಥೆ',
    heroSubtitle:
      'ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿ, ಸಮುದಾಯ, ಸಂಸ್ಥೆ ಮತ್ತು ಸರ್ಕಾರಿ ಘಟಕ — 12 ಭಂಡಾರಗಳು, ಸೇವಾರ್ಥ (CIISR) ಮತ್ತು ಲೋಕಾರ್ಥ (C-Commerce) ಮೂಲಕ ತಾಂಡಾ/ಗ್ರಾಮದಿಂದ ವಿಶ್ವದವರೆಗೆ ಸಂಪರ್ಕಿತ.',
    exploreCta: '3D ಯಲ್ಲಿ 12 ಭಂಡಾರಗಳನ್ನು ನೋಡಿ',
    simulatorCta: '4ALL ಮ್ಯಾಚರ್ ತೆರೆಯಿರಿ',
    wingsLabel: 'ಭಾಷಿಣಿ ಬಹುಭಾಷಾ ಧ್ವನಿ ಮತ್ತು AI ಬೆಂಬಲಿತ',
  },
};

export const BHANDARS: BhandarItem[] = [
  {
    id: 'yojan',
    section: 'G',
    name: 'Yojan Bhandar',
    sanskritSub: 'योजन',
    englishTitle: 'Government Schemes, Grants & Support',
    color: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.45)',
    wing: 'sevartha',
    tierRule: 'Standard & Certified',
    summary:
      'Discover, check eligibility, apply with step-by-step guidance or verified CSC helpers, and track Central, State, Local, and Foundation grants.',
    highlights: [
      'Consent-based profile eligibility check & proactive AI alerts',
      'Application status tracking & public delivery feedback to departments',
      'Foundation & charitable grant schemes alongside government programmes',
    ],
    integrations: ['myScheme', 'State Scheme Portals'],
    safeguards: [
      'Verified Government Body badge prevents impersonation',
      'Helpers may charge only declared assistance fees, never for the scheme itself',
      'Foreign-funded grants comply strictly with FCRA 2010',
    ],
    sampleOffer: 'Verified CSC Assistance & Foundation Scholarship Grants',
    sampleRequire: 'Eligible PM-KISAN, MSME Subsidy, or Education Grant',
  },
  {
    id: 'udyam',
    section: 'H',
    name: 'Udyam Bhandar',
    sanskritSub: 'उद्यम',
    englishTitle: 'Startups, MSMEs & IT Enterprises',
    color: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    wing: 'lokartha',
    tierRule: 'Standard & Certified',
    summary:
      'Start, scale, buy, sell, or franchise businesses — plus Lokartha B2B marketplace featuring IT Services from solo freelancers to major enterprises.',
    highlights: [
      'Udyam Registration, DPIIT startup recognition & GSTIN badges',
      'Connect founders with mentors, incubators, suppliers, and policy makers',
      'Full-spectrum IT Services (unlike traditional e-commerce portals)',
    ],
    integrations: ['Udyam Registration', 'Startup India'],
    safeguards: [
      'Introductions only — public investment solicitation strictly barred per SEBI rules',
      'Franchise & business-sale listings require verified seller identity & key terms',
    ],
    sampleOffer: 'Custom Cloud/AI IT Services, Accounting & Franchise Models',
    sampleRequire: 'Enterprise Software Partner, B2B Suppliers, or Mentorship',
  },
  {
    id: 'udyog',
    section: 'I',
    name: 'Udyog Bhandar',
    sanskritSub: 'उद्योग',
    englishTitle: 'Employment, Gig Work & Apprenticeships',
    color: '#6366F1',
    glowColor: 'rgba(99, 102, 241, 0.45)',
    wing: 'lokartha',
    tierRule: 'Standard & Certified',
    summary:
      'Connects job seekers with verified employers across full-time, part-time, contract, gig, daily-wage, and apprenticeship roles.',
    highlights: [
      'Skill-gap diagnostics linking directly to training in Vidya Bhandar',
      'Community & institution referrals with live application tracking',
      'Hyperlocal daily-wage & formal career matching across DIGIPIN zones',
    ],
    integrations: ['National Career Service (NCS)', 'e-Shram', 'NAPS'],
    safeguards: [
      'Only verified employers may post opportunities',
      'Zero application fee policy — charging job seekers is strictly prohibited',
    ],
    sampleOffer: 'Verified Apprenticeship Openings & Skilled Technical Roles',
    sampleRequire: 'District-level Technicians, Software Engineers, or Artisans',
  },
  {
    id: 'pashu',
    section: 'J',
    name: 'Pashu Bhandar',
    sanskritSub: 'पशु',
    englishTitle: 'Veterinary Care, Livestock & Animal Welfare',
    color: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    wing: 'both',
    tierRule: 'Regulated (Level 3 + Certified)',
    summary:
      'Supports livestock farmers, pet owners, veterinarians, dairy cooperatives, kennels, and animal shelters with tele-vet care and health records.',
    highlights: [
      'In-person & tele-veterinary consultations + vaccination/deworming alerts',
      'Pet adoption through registered shelters & lost-and-found notices',
      'Feed, fodder, dairy cooperative links & livestock insurance discovery',
    ],
    integrations: ['Bharat Pashudhan (INAPH)'],
    safeguards: [
      'Vets must hold valid VCI or State Veterinary Council registration',
      'Complies with Prevention of Cruelty to Animals Act 1960 & state cattle laws',
      'Strict ban on wildlife or protected species trade (Wild Life Protection Act 1972)',
    ],
    sampleOffer: 'Tele-Veterinary Consultation & Registered Shelter Adoption',
    sampleRequire: 'Emergency Dairy Cattle Vet or Organic Fodder Supply',
  },
  {
    id: 'jan',
    section: 'K',
    name: 'Jan Bhandar',
    sanskritSub: 'जन',
    englishTitle: 'Communities, Culture & Default Chapters',
    color: '#EC4899',
    glowColor: 'rgba(236, 72, 153, 0.45)',
    wing: 'both',
    tierRule: 'Community Core',
    summary:
      'Hosts every community on Sevagraha — organised by geography, profession, passion, religion, and Culture (consciously replacing divisive caste labels).',
    highlights: [
      'One Default Community per State, UT & overseas country on enrolment',
      'National communities with State, District, Taluka & City sub-chapters',
      'Joint community initiatives, threaded discussions & privacy-protected polls',
    ],
    integrations: ['Local Government Directory (LGD)', 'ISO 3166', 'DIGIPIN / LOKESHAN'],
    safeguards: [
      'Caste terminology replaced with positive Culture traditions & rituals',
      'Religion/culture visibility controlled by user; never used for ads or profiling',
      'Hate speech & inter-group hostility strictly screened before publication',
    ],
    sampleOffer: 'State Default Community & Global Cultural/Professional Chapters',
    sampleRequire: 'Local Residents Forum, Doctors Guild, or Heritage Sangha',
  },
  {
    id: 'krishi',
    section: 'L',
    name: 'Krishi Bhandar',
    sanskritSub: 'कृषि',
    englishTitle: 'Agriculture, Mandi Prices & Agri-Tech',
    color: '#84CC16',
    glowColor: 'rgba(132, 204, 22, 0.45)',
    wing: 'both',
    tierRule: 'Regulated (Level 3 + Certified)',
    summary:
      'Empowers farmers & FPOs with crop advisories, real-time mandi rates, hyperlocal IMD weather, soil health, equipment hire, and direct produce trade.',
    highlights: [
      'Hire tractors, harvesters & agri-drones by DIGIPIN / village cluster',
      'Book KVK & agronomy experts + crop-specific price & weather alerts',
      'Direct farmer-to-buyer produce listings & FPO aggregation',
    ],
    integrations: ['e-NAM', 'Agmarknet', 'IMD Weather', 'Soil Health Card', 'Agristack'],
    safeguards: [
      'Seeds, fertilisers & pesticides require Level 3 licence checks (Seeds Act 1966, FCO 1985, Insecticides Act 1968)',
      'Prohibited hazardous chemicals blocked automatically',
    ],
    sampleOffer: 'Drone Spraying Rental, Soil Testing & FPO Organic Harvest',
    sampleRequire: 'Certified Seeds, Cold Storage, or KVK Agronomy Advice',
  },
  {
    id: 'arogya',
    section: 'M',
    name: 'Arogya Bhandar',
    sanskritSub: 'आरोग्य',
    englishTitle: 'Health, Telemedicine & Wellness',
    color: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.45)',
    wing: 'both',
    tierRule: 'Regulated (Level 3 + Certified)',
    summary:
      'Connects citizens with NMC/AYUSH-registered doctors, hospitals, labs, health camps, and consent-driven ABHA health records.',
    highlights: [
      'In-person & teleconsultation bookings + health & screening camp volunteers',
      'Prominent 108 / 112 emergency numbers & Tele-MANAS mental health helpline',
      'Yoga, AYUSH & caregiver wellness communities',
    ],
    integrations: ['ABDM (ABHA, HFR, HPR)'],
    safeguards: [
      'Strictly NMC, State Medical Council, or AYUSH registered practitioners only',
      'Zero sale of medicines permitted; AI layer never diagnoses or prescribes',
      'Highest health-data encryption; patient-safety complaints auto-pause listings',
    ],
    sampleOffer: 'Verified Teleconsultation & Community Blood/Eye Screening Camp',
    sampleRequire: 'Cardiology Opinion, Diagnostic Lab, or Yoga Therapy',
  },
  {
    id: 'vidya',
    section: 'N',
    name: 'Vidya Bhandar',
    sanskritSub: 'विद्या',
    englishTitle: 'Education, Skilling & Knowledge',
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.45)',
    wing: 'both',
    tierRule: 'Standard & Certified',
    summary:
      'Schools, colleges, courses, digital learning products, scholarships, coaching, and DigiLocker-verified learner credentials.',
    highlights: [
      'Safe learning environment accessible to Supervised Minors (Phase 2)',
      'Links Udyog Bhandar skill gaps directly to certified skilling courses',
      'Scholarship & exam discovery synced with Yojan Bhandar',
    ],
    integrations: ['National Scholarship Portal', 'Skill India Digital', 'DigiLocker'],
    safeguards: [
      'Child tutoring booked solely by verified Level 2 Guardians',
      'Mandatory background verification & Level 3 check for child-facing providers',
    ],
    sampleOffer: 'Multilingual AI Coding Bootcamp & School Volunteer Mentorship',
    sampleRequire: 'Verified Science Tutor, Polytechnic Course, or Scholarship Info',
  },
  {
    id: 'nyaya',
    section: 'O',
    name: 'Nyaya Bhandar',
    sanskritSub: 'न्याय',
    englishTitle: 'Legal Awareness, Aid & Advocates',
    color: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    wing: 'sevartha',
    tierRule: 'Zero-Fee Statutory',
    summary:
      'Plain-language citizen rights guides, RTI & document templates, free Legal Services Authority & Tele-Law access, and BCI-compliant advocate directory.',
    highlights: [
      'Connects citizens to NALSA, Tele-Law & Lok Adalat schedules',
      'Plain-language guides on consumer, labour, tenancy, property & family rights',
      'Displays only Bar Council-permitted advocate credentials',
    ],
    integrations: ['NALSA', 'Tele-Law'],
    safeguards: [
      '0% platform fee, zero ratings, zero certification badge & zero promo ranking for advocates (BCI compliance)',
      'Awareness guides explicitly marked as informational, not legal advice',
    ],
    sampleOffer: 'Pro-Bono Legal Aid Clinic & Consumer Rights Templates',
    sampleRequire: 'Lok Adalat Schedule, RTI Guidance, or Enrolment-Verified Advocate',
  },
  {
    id: 'vitta',
    section: 'P',
    name: 'Vitta Bhandar',
    sanskritSub: 'वित्त',
    englishTitle: 'Financial Inclusion & Formal Literacy',
    color: '#EAB308',
    glowColor: 'rgba(234, 179, 8, 0.45)',
    wing: 'lokartha',
    tierRule: 'Regulated (Level 3 + Certified)',
    summary:
      'Formal financial literacy, fraud awareness, PMJDY/PMJJBY/PMSBY/APY social security schemes, and strictly regulated advisory services.',
    highlights: [
      'Lists products exclusively from RBI, SEBI, IRDAI, or PFRDA regulated entities',
      'Access SEBI-registered investment advisers & registered tax practitioners',
      'Multilingual digital-fraud & cyber-hygiene awareness kits',
    ],
    integrations: ['RBI / SEBI / IRDAI / PFRDA Entity Registries'],
    safeguards: [
      'User-to-user lending, chit funds & collective investment schemes prohibited',
      'Unregistered investment advice completely blocked',
    ],
    sampleOffer: 'Registered GST/Tax Compliance Filing & Atal Pension Enrolment',
    sampleRequire: 'SEBI-Registered Financial Planner or MSME Mudra Loan Guidance',
  },
  {
    id: 'sanskriti',
    section: 'Q',
    name: 'Sanskriti Bhandar',
    sanskritSub: 'संस्कृति',
    englishTitle: 'Culture, Sampradaya, Heritage & Arts',
    color: '#FB923C',
    glowColor: 'rgba(251, 146, 60, 0.45)',
    wing: 'both',
    tierRule: 'Standard & Certified',
    summary:
      'Preserves living heritage — festivals, temples, mathas, places of worship, classical music, literature, artisans, handicrafts, and cultural events.',
    highlights: [
      'Global & local calendar of cultural, spiritual & heritage festivals',
      'Supports GI-tagged handicrafts, books, ritual services & art classes',
      'Dedicated home pages for cultural trusts, temples & heritage institutions',
    ],
    integrations: ['GI Registry / Cultural Event Calendars'],
    safeguards: [
      'Zero tolerance for content hurting religious sentiments or demeaning any group',
      'Promotes mutual respect across sampradayas and regional languages',
    ],
    sampleOffer: 'GI-Tagged Channapatna Crafts, Carnatic Music Classes & Temple Utsava',
    sampleRequire: 'Artisan Marketplace Access, Heritage Restoration, or Priest Services',
  },
  {
    id: 'seva',
    section: 'R',
    name: 'Seva Bhandar',
    sanskritSub: 'सेवा',
    englishTitle: 'CIISR Volunteering, Donations & Civic Assets',
    color: '#2DD4BF',
    glowColor: 'rgba(45, 212, 191, 0.45)',
    wing: 'sevartha',
    tierRule: 'Zero-Fee Statutory',
    summary:
      'The heart of Sevartha: launch community initiatives, track QR/OTP volunteer hours, adopt civic assets (schools, lakes, temples, roads, water plants), with instant CIISR ledgers.',
    highlights: [
      'Donate money, kind, space, or time — visible on app & portal within seconds',
      'Adopt & maintain village schools, temples, lakes, roads, forests & graveyards',
      'Every rupee of outflow requires Retired High/Supreme Court Judge Panel approval',
    ],
    integrations: ['RBI Payment Aggregator (0% Platform Fee)', 'QR/OTP Attendance', 'DIGIPIN Assets'],
    safeguards: [
      'Founders & staff are strictly non-signatory to charity outflows',
      'Foreign monetary donations restricted to FCRA-2010 registered institutions',
      'CIISR is Sevagraha recognition (distinct from Companies Act 2013 CSR)',
    ],
    sampleOffer: 'Lake Rejuvenation Drive, School Smart-Board Donation & 40 Volunteer Hours',
    sampleRequire: 'Volunteers for Village Water Treatment Plant or Temple Annadana',
  },
];

export const GEO_HIERARCHY = [
  { level: 1, rural: 'Hamlet / Thanda', urban: 'Sub-ward', code: 'LGD + DIGIPIN', scope: 'Hyperlocal household & civic asset grid' },
  { level: 2, rural: 'Village', urban: 'Ward', code: 'LGD Village/Ward', scope: 'Schools, temples, lakes, roads, clinics' },
  { level: 3, rural: 'Gram Panchayat', urban: 'Assembly Constituency', code: 'LGD GP / ECI AC', scope: 'Local schemes, area polls & seva drives' },
  { level: 4, rural: 'Taluka / Block', urban: 'Taluka / Zone', code: 'LGD Sub-District', scope: 'Profession guilds (e.g., Taluka Doctors)' },
  { level: 5, rural: 'District', urban: 'District', code: 'LGD District', scope: 'Mandatory India residency anchor & mandi hub' },
  { level: 6, rural: 'State / Union Territory', urban: 'State / UT', code: 'LGD State', scope: 'Default Community + official state language' },
  { level: 7, rural: 'National (India)', urban: 'National (India)', code: 'ISO 3166 (IN)', scope: '4ALL national federation & central schemes' },
  { level: 8, rural: 'Global Diaspora', urban: 'Global Cities', code: 'ISO 3166', scope: 'Country Default Communities worldwide' },
];

export const SILO_DIMENSIONS = [
  {
    name: 'Region-wise',
    subtitle: 'Thanda to Global',
    description: '8-tier rural/urban hierarchy anchored by LGD, ISO 3166, DIGIPIN & LOKESHAN maps.',
    accent: '#38BDF8',
  },
  {
    name: 'Profession-wise',
    subtitle: 'Guilds at Every Tier',
    description: 'Doctors, engineers, advocates, farmers, teachers, artisans & IT freelancers mapped by Taluka to Nation.',
    accent: '#6366F1',
  },
  {
    name: 'Passion-wise',
    subtitle: 'Shared Purpose',
    description: 'Environment, lake restoration, yoga, literature, open-source tech, classical arts & youth sports.',
    accent: '#2DD4BF',
  },
  {
    name: 'Religion-wise',
    subtitle: 'Respectful Belonging',
    description: 'User-controlled visibility; strictly isolated from advertising, profiling, or biased ranking.',
    accent: '#F59E0B',
  },
  {
    name: 'Culture-wise (Replaces Caste)',
    subtitle: 'Nurturing Traditions Without Division',
    description: 'Consciously eliminates the word "caste" — reframing heritage rituals (birth, marriage, lifecycle customs) as inclusive Culture.',
    accent: '#EC4899',
  },
];

export const LOKESHAN_SAMPLE_NODES = [
  {
    digipin: '48K-9P2-7M1X',
    place: 'Kanakapura Thanda & Lake Cluster',
    tier: 'Hamlet / Thanda • Gram Panchayat',
    bhandar: 'Seva & Krishi',
    type: 'sevartha' as const,
    status: 'Water Treatment Plant & Lake Desilting • 142 Volunteers Active',
  },
  {
    digipin: '48K-3J8-2Q9L',
    place: 'Bengaluru South — Ward 154 Assembly Hub',
    tier: 'Ward • Assembly Constituency',
    bhandar: 'Udyam & Arogya',
    type: 'lokartha' as const,
    status: '84 Verified IT Freelancers • 19 NMC Tele-Consult Clinics',
  },
  {
    digipin: '29A-6C4-8R5V',
    place: 'Mandya District FPO Agri-Corridor',
    tier: 'Taluka • District',
    bhandar: 'Krishi & Pashu',
    type: 'lokartha' as const,
    status: '12 Drone Equipment Rentals • 4 VCI Livestock Clinics',
  },
  {
    digipin: 'GLOBAL-US-CA',
    place: 'Global Diaspora — USA Country Chapter',
    tier: 'Overseas Country Default Community',
    bhandar: 'Jan & Sanskriti',
    type: 'sevartha' as const,
    status: 'FCRA-Compliant Heritage Grants & Diaspora Mentorship',
  },
];
