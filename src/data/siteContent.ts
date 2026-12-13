export type SiteLang = 'en' | 'hi';

export type LokationLayer = 'causes' | 'needs' | 'volunteers' | 'sellers';

export interface DigipinPin {
  id: string;
  digipin: string;
  layer: LokationLayer;
  title: string;
  titleHi: string;
  neighbourhood: string;
  cityState: string;
  lat: number;
  lon: number;
  summary: string;
  summaryHi: string;
  verifiedTag: string;
}

export const DIGIPIN_PINS: DigipinPin[] = [
  {
    id: 'pin-1',
    digipin: '4P3-JL7-M7PJ',
    layer: 'causes',
    title: 'Annapurna Community Kitchen (Sample)',
    titleHi: 'अन्नपूर्णा सामुदायिक रसोई (उदाहरण)',
    neighbourhood: 'Jayanagar Block 4 • Ward 154',
    cityState: 'Bengaluru, Karnataka',
    lat: 12.925,
    lon: 77.593,
    summary: 'Verified daily mid-day meal kitchen seeking rice, pulses, and weekend volunteers.',
    summaryHi: 'दैनिक भोजन सेवा हेतु सत्यापित सामुदायिक रसोई — अनाज और स्वयंसेवकों की आवश्यकता।',
    verifiedTag: 'Level 2 + Document Verified (Sample)',
  },
  {
    id: 'pin-2',
    digipin: '4PJ-MM7-C8KK',
    layer: 'sellers',
    title: 'Kaveri Women Handloom SHG (Sample)',
    titleHi: 'कावेरी महिला हैंडलूम स्वयं सहायता समूह (उदाहरण)',
    neighbourhood: 'Channapatna Artisan Cluster',
    cityState: 'Ramanagara, Karnataka',
    lat: 12.651,
    lon: 77.206,
    summary: 'Handwoven natural-dye textiles & wooden craft direct from 18 women artisans.',
    summaryHi: '18 महिला कारीगरों द्वारा निर्मित प्राकृतिक रंगों के हस्तशिल्प और वस्त्र सीधे खरीदें।',
    verifiedTag: 'Lokartha Artisan Verified (Sample)',
  },
  {
    id: 'pin-3',
    digipin: '4M6-84L-LJ73',
    layer: 'needs',
    title: 'Primary School Solar & Water Filter Need (Sample)',
    titleHi: 'प्राथमिक विद्यालय सोलर व जल फ़िल्टर आवश्यकता (उदाहरण)',
    neighbourhood: 'Panchayat Ward 02 • Rural Cluster',
    cityState: 'Mandya, Karnataka',
    lat: 12.521,
    lon: 76.895,
    summary: 'Clean drinking water filtration & 2kW solar inverter requested by school committee.',
    summaryHi: 'विद्यालय समिति द्वारा स्वच्छ पेयजल फ़िल्टर व 2kW सोलर इन्वर्टर की आवश्यकता।',
    verifiedTag: 'Institution Verified Need (Sample)',
  },
  {
    id: 'pin-4',
    digipin: '39J-3P3-487K',
    layer: 'volunteers',
    title: 'Yamuna Ghat & Neighbourhood Tree Care (Sample)',
    titleHi: 'यमुना घाट व मोहल्ला वृक्ष सेवा दल (उदाहरण)',
    neighbourhood: 'Civil Lines • Sub-ward 09',
    cityState: 'New Delhi, Delhi',
    lat: 28.678,
    lon: 77.224,
    summary: 'Sunday morning sapling watering & civic clean-up drive; QR attendance enabled.',
    summaryHi: 'रविवार प्रातः पौधारोपण व स्वच्छता अभियान — QR उपस्थिति व सेवा प्रमाणपत्र सहित।',
    verifiedTag: 'Sevartha Initiative (Sample)',
  },
  {
    id: 'pin-5',
    digipin: '4FM-6FT-JPCJ',
    layer: 'sellers',
    title: 'Sahyadri Organic Farmer FPO (Sample)',
    titleHi: 'सह्याद्रि जैविक किसान FPO (उदाहरण)',
    neighbourhood: 'Mulshi Taluka Agri-Hub',
    cityState: 'Pune, Maharashtra',
    lat: 18.501,
    lon: 73.512,
    summary: 'Fresh millets, cold-pressed oils & seasonal produce directly from smallholders.',
    summaryHi: 'छोटे किसानों से सीधे ताज़ा श्रीअन्न (मिलेट्स), कोल्ड-प्रेस्ड तेल और उपज।',
    verifiedTag: 'FPO Direct Seller (Sample)',
  },
  {
    id: 'pin-6',
    digipin: '378-47F-TT4K',
    layer: 'causes',
    title: 'Mobile Rural Health Screening Van (Sample)',
    titleHi: 'ग्रामीण मोबाइल स्वास्थ्य जांच वैन (उदाहरण)',
    neighbourhood: 'Barabanki Block 04',
    cityState: 'Lucknow Region, Uttar Pradesh',
    lat: 26.925,
    lon: 81.192,
    summary: 'NMC-registered volunteer doctors conducting preventive eye & diabetes screening.',
    summaryHi: 'पंजीकृत चिकित्सकों द्वारा नेत्र एवं मधुमेह जांच शिविर।',
    verifiedTag: 'Level 3 Medical Verified (Sample)',
  },
];

export const SITE_COPY: Record<
  SiteLang,
  {
    nav: {
      problem: string;
      pillars: string;
      lokation: string;
      trust: string;
      partners: string;
      faq: string;
      waitlist: string;
      templates: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subline: string;
      earlyAccessCta: string;
      appStore: string;
      playStore: string;
      tickerLabel: string;
      tickerItems: Array<{ label: string; value: string; note: string }>;
    };
    problem: {
      eyebrow: string;
      title: string;
      subtitle: string;
      fragmentedTitle: string;
      fragmentedPoints: string[];
      unifiedTitle: string;
      unifiedPoints: string[];
    };
    pillars: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'sevartha' | 'lokartha' | 'lokation';
        name: string;
        rootMeaning: string;
        accent: string;
        tagline: string;
        description: string;
        cta: string;
        metricsLabel: string;
      }>;
    };
    howItWorks: {
      eyebrow: string;
      title: string;
      steps: Array<{
        step: string;
        title: string;
        sanskrit: string;
        body: string;
      }>;
    };
    lokation: {
      eyebrow: string;
      title: string;
      subtitle: string;
      precisionLine: string;
      layers: Record<LokationLayer, string>;
    };
    trust: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pillars: Array<{ title: string; detail: string }>;
    };
    stories: {
      eyebrow: string;
      title: string;
      disclaimer: string;
      cards: Array<{
        type: string;
        name: string;
        place: string;
        image: string;
        alt: string;
        beforeAfter: string;
        story: string;
        templateKey: 'cause' | 'seller' | 'story';
      }>;
    };
    partners: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tracks: Array<{
        id: string;
        title: string;
        benefit: string;
        cta: string;
      }>;
    };
    showcase: {
      eyebrow: string;
      title: string;
      subtitle: string;
      screens: Array<{ id: string; label: string; desc: string }>;
      languages: string[];
    };
    team: {
      eyebrow: string;
      title: string;
      mission: string;
    };
    press: {
      eyebrow: string;
      title: string;
      note: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      items: Array<{ q: string; a: string }>;
    };
    finalCta: {
      title: string;
      subtitle: string;
      placeholderName: string;
      placeholderContact: string;
      roleLabel: string;
      submitBtn: string;
      whatsappBtn: string;
    };
    footer: {
      tagline: string;
      legalNote: string;
      grievance: string;
    };
  }
> = {
  en: {
    nav: {
      problem: 'Why Sevagraha',
      pillars: 'Three Pillars',
      lokation: 'LOKATION',
      trust: 'Trust & Privacy',
      partners: 'Partners',
      faq: 'FAQ',
      waitlist: 'Join Early Access',
      templates: 'Explore Templates',
    },
    hero: {
      eyebrow: 'SEVA + ARTHA + LOKATION • ONE NATION, ONE APPLICATION',
      headline: 'One Nation. One Application. Infinite Ways to Do Good.',
      subline:
        'Give with verified transparency through Sevartha, buy from local artisans and farmers through Lokartha, and connect down to every DIGIPIN neighbourhood through LOKATION.',
      earlyAccessCta: 'Join Early Access Waitlist',
      appStore: 'App Store (Pre-Launch)',
      playStore: 'Google Play (Pre-Launch)',
      tickerLabel: 'Pre-Launch Architecture Readiness (Live Counters Activate at Launch)',
      tickerItems: [
        { label: 'Verified Causes Target', value: 'Launch Ready', note: 'Pending NGO onboarding' },
        { label: 'Local Sellers & SHGs', value: 'Zero-Inventory', note: 'Direct livelihood model' },
        { label: 'LOKATION Grid', value: 'DIGIPIN Ready', note: 'Pin-to-doorstep precision' },
        { label: 'Charity Platform Fee', value: '0% Fee', note: 'CIISR 100% transparency' },
      ],
    },
    problem: {
      eyebrow: 'The Gap Today',
      title: 'Good Intentions Shouldn’t Be Lost in Fragmented Apps.',
      subtitle:
        'Today, citizens face dozens of unverified donation links, while India’s artisans, farmers, and women’s self-help groups remain invisible behind algorithm-driven mega-marketplaces.',
      fragmentedTitle: 'Today’s Scattered Ecosystem',
      fragmentedPoints: [
        'Unverified donation appeals with no visibility into how funds were spent',
        'Local artisans, farmers, and SHGs priced out by middlemen and high commissions',
        'Volunteers unable to discover urgent community needs on their own street',
        'Inaccurate addresses preventing aid and goods from reaching rural & urban doorsteps',
      ],
      unifiedTitle: 'Unified in Sevagraha',
      unifiedPoints: [
        'One verified app uniting Sevartha (giving), Lokartha (livelihoods) & LOKATION',
        'DIGIPIN grid links every donor, volunteer, NGO & seller down to the exact doorstep',
        'End-to-end donation tracking, receipts & independent outflow scrutiny',
        'Warm multilingual UX in English, Hindi & regional Indian languages',
      ],
    },
    pillars: {
      eyebrow: 'Seva + Artha + Location',
      title: 'Three Connected Pillars. One National Trust Layer.',
      subtitle:
        'Click or tap any pillar to preview its live workflow inside the Sevagraha application.',
      items: [
        {
          id: 'sevartha',
          name: 'SEVARTHA',
          rootMeaning: 'Seva (Selfless Service) + Artha (Purpose)',
          accent: '#2E8B57',
          tagline: 'Verified Giving, Volunteering & Real-Time Impact',
          description:
            'Discover vetted NGOs, community kitchens, schools, and local relief drives. Contribute money, goods, time, or professional skills with instant receipts and visible milestone tracking.',
          cta: 'Explore Sample Cause',
          metricsLabel: '0% Platform Fee on Donations',
        },
        {
          id: 'lokartha',
          name: 'LOKARTHA',
          rootMeaning: 'Loka (People) + Artha (Livelihood)',
          accent: '#C85A32',
          tagline: 'Hyperlocal Commerce That Sustains Dignified Work',
          description:
            'Shop directly from verified Indian artisans, farmers, FPOs, women’s self-help groups, and local service providers—including independent IT and skilled professionals.',
          cta: 'Explore Sample Seller',
          metricsLabel: 'Direct Settlement to Local Creators',
        },
        {
          id: 'lokation',
          name: 'LOKATION',
          rootMeaning: 'Always Spelled with a "K" • Powered by DIGIPIN',
          accent: '#1E2A5A',
          tagline: 'Neighbourhood-Level Precision Across Every Pin Code',
          description:
            'Built on India’s DIGIPIN digital addressing grid, LOKATION lets you toggle nearby Causes, Needs, Volunteers, and Sellers—so help reaches the exact doorstep or village courtyard.',
          cta: 'Inspect LOKATION Grid',
          metricsLabel: '4m × 4m DIGIPIN Cell Precision',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How Sevagraha Works',
      title: 'Three Simple Steps from Intent to Impact.',
      steps: [
        {
          step: '01',
          title: 'Discover Nearby with LOKATION',
          sanskrit: 'Loka • Neighbourhood Presence',
          body: 'Open the LOKATION map to see verified NGOs, urgent community needs, local farmers, artisans, and volunteer drives inside your DIGIPIN neighbourhood.',
        },
        {
          step: '02',
          title: 'Give or Buy in One Tap',
          sanskrit: 'Seva or Artha • Unified Action',
          body: 'Donate funds, goods, or hours via Sevartha—or purchase directly from local sellers via Lokartha using UPI and trusted RBI-authorised payment rails.',
        },
        {
          step: '03',
          title: 'See Verified, Doorstep Impact',
          sanskrit: 'Pramana • Proof & Continuity',
          body: 'Receive your instant receipt, tax-benefit record where applicable, and live milestone updates showing exactly how your rupee or hour strengthened your community.',
        },
      ],
    },
    lokation: {
      eyebrow: 'LOKATION + GeoAI Deep-Dive (With a "K")',
      title: 'GeoAI Precision: Help Reaches the Exact Doorstep.',
      subtitle:
        'Traditional pin codes span thousands of households. LOKATION pairs GeoAI spatial intelligence with India’s alphanumeric DIGIPIN grid to detect urgent need hotspots, match nearest volunteers and artisans, and route support to the exact doorstep.',
      precisionLine:
        'Toggle live sample layers below to inspect how DIGIPIN connects communities across India.',
      layers: {
        causes: 'Causes',
        needs: 'Needs',
        volunteers: 'Volunteers',
        sellers: 'Sellers',
      },
    },
    trust: {
      eyebrow: 'Our Core Competitive Advantage',
      title: 'Designed for Unquestionable Public Trust.',
      subtitle:
        'Giving and local commerce only work at national scale when every citizen knows their money, goods, and personal data are protected.',
      pillars: [
        {
          title: 'Multi-Stage Cause & NGO Verification',
          detail:
            'Every NGO, trust, and community group undergoes registration checks, DigiLocker identity verification of admins, and Bot + Human review before going live.',
        },
        {
          title: 'UPI & RBI-Authorised Split Settlement',
          detail:
            'Sevagraha never holds or pools user funds directly. Payments settle via RBI-authorised payment aggregators with instant receipts and 80G tax documents where eligible.',
        },
        {
          title: 'End-to-End Outflow Tracking',
          detail:
            'Every rupee donated via Sevartha maps to published milestones and independent outflow oversight—keeping operational salaries strictly separated from charity funds.',
        },
        {
          title: 'DPDP Act 2023 Privacy by Design',
          detail:
            'Clear consent notices in your own language, India-only data residency, no Aadhaar number storage, and zero sale of personal or religious/cultural data for advertising.',
        },
      ],
    },
    stories: {
      eyebrow: 'Human Impact Blueprint (Illustrative Pre-Launch Stories)',
      title: 'Dignity, Livelihood & Joy—Never Pity.',
      disclaimer:
        'Note: In keeping with our integrity commitment, no fabricated testimonials or inflated stats are published. Below are illustrative pre-launch story templates showing how verified NGOs, sellers, and impact journeys will appear once live.',
      cards: [
        {
          type: 'Cause Template • Sevartha',
          name: 'Annapurna Community Kitchen (Illustrative)',
          place: 'Jayanagar, Bengaluru • DIGIPIN4 4P3-JL7-M7PJ',
          image: `${import.meta.env.BASE_URL}images/sevartha-kitchen.jpg`,
          alt: 'Smiling Indian community volunteers serving warm meals in a sunlit courtyard',
          beforeAfter: 'Template Flow: Meal Need Posted → 24 Neighbourhood Volunteers Matched',
          story:
            'How a verified neighbourhood kitchen coordinates grain donations, weekend volunteers, and transparent daily meal counts without middlemen.',
          templateKey: 'cause',
        },
        {
          type: 'Seller Template • Lokartha',
          name: 'Kaveri Women Handloom SHG (Illustrative)',
          place: 'Channapatna, Karnataka • DIGIPIN4 4PJ-MM7-C8KK',
          image: `${import.meta.env.BASE_URL}images/lokartha-artisan.jpg`,
          alt: 'Proud Indian woman artisan showcasing handwoven textiles and pottery in warm light',
          beforeAfter: 'Template Flow: Local Workshop → Direct City Buyers via LOKATION',
          story:
            'How 18 women artisans list handwoven textiles directly to nearby conscious buyers while retaining full fair-price earnings.',
          templateKey: 'seller',
        },
        {
          type: 'Impact Story Template • FPO & SHG',
          name: 'Sahyadri Organic Farmer Collective (Illustrative)',
          place: 'Mulshi, Maharashtra • DIGIPIN4 4FM-6FT-JPCJ',
          image: `${import.meta.env.BASE_URL}images/farmer-shg.jpg`,
          alt: 'Smiling Indian farmers and cooperative members sorting fresh organic harvest',
          beforeAfter: 'Template Flow: Farm Harvest → Direct Neighbourhood Subscriptions',
          story:
            'How smallholder farmers connect with housing societies and local schools for fair-price produce and zero-waste community sharing.',
          templateKey: 'story',
        },
      ],
    },
    partners: {
      eyebrow: 'Build India Together',
      title: 'Five Dedicated Tracks for Partners & Changemakers.',
      subtitle:
        'Whether you run a grassroots community kitchen, craft handlooms, lead corporate CSR, or serve in municipal governance, Sevagraha gives you purpose-built tools.',
      tracks: [
        {
          id: 'ngo',
          title: 'NGOs, Trusts & Causes',
          benefit: 'Zero-fee donation collection, milestone updates, volunteer QR check-in & verified badge.',
          cta: 'Register as NGO / Cause',
        },
        {
          id: 'seller',
          title: 'Artisans, Farmers & SHGs',
          benefit: 'Zero inventory lock-in, hyperlocal LOKATION discovery & direct UPI settlement.',
          cta: 'Register as Lokartha Seller',
        },
        {
          id: 'volunteer',
          title: 'Volunteers & Youth',
          benefit: 'Discover causes within walking distance, log verified service hours & earn certificates.',
          cta: 'Sign Up as Volunteer',
        },
        {
          id: 'csr',
          title: 'Corporate CSR & Foundations',
          benefit: 'Geo-tagged DIGIPIN impact audits, district-level need discovery & verified NGO matching.',
          cta: 'Partner for CSR',
        },
        {
          id: 'govt',
          title: 'Government & Civic Bodies',
          benefit: 'Verified `.gov.in` pages, scheme discovery, civic grievance loops & citizen volunteering.',
          cta: 'Connect Civic Department',
        },
      ],
    },
    showcase: {
      eyebrow: 'Designed for Every Smartphone in India',
      title: 'Multilingual, Voice-First & Accessible by Default.',
      subtitle:
        'Built with WCAG 2.2 AA contrast, large tap targets, lightweight 4G performance, and regional-script typography across India’s languages.',
      screens: [
        { id: 'donate', label: 'Sevartha Donate Flow', desc: 'One-tap UPI giving with instant receipt & fund-milestone tracking.' },
        { id: 'impact', label: 'Live Impact Ledger', desc: 'Personal record of rupees given, volunteer hours & local artisans backed.' },
        { id: 'store', label: 'Lokartha Storefront', desc: 'Verified artisans, farmers & SHGs sorted by distance & craft.' },
        { id: 'map', label: 'LOKATION DIGIPIN Grid', desc: 'Toggle Causes, Needs, Volunteers & Sellers at 4m × 4m precision.' },
      ],
      languages: ['English', 'हिन्दी', 'ಕನ್ನಡ', 'தமிழ்', 'తెలుగు', 'मराठी', 'বাংলা', 'ગુજરાતી'],
    },
    team: {
      eyebrow: 'Stewardship & Vision',
      title: 'Built in Public Trust, Grounded in Seva.',
      mission:
        'Our mission is simple: unite India’s generosity and local enterprise on a single transparent infrastructure—where every rupee, every skill, and every livelihood is valued with dignity.',
    },
    press: {
      eyebrow: 'Partners, Press & Recognition',
      title: 'Ecosystem Partnerships Opening Soon.',
      note: 'Pre-launch commitment: Sevagraha displays only verified live partners. Partner slots below are reserved for verified NGOs, FPOs, civic bodies, and media coverage upon formal onboarding.',
    },
    faq: {
      eyebrow: 'Questions Answered Clearly',
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'How does Sevagraha keep Sevartha donations trustworthy?',
          a: 'Every NGO or community cause must pass identity verification (DigiLocker for admins), document scrutiny, and Bot + Human review. Donations move through RBI-authorised payment aggregators with instant receipts and milestone tracking.',
        },
        {
          q: 'What makes Lokartha different from regular e-commerce apps?',
          a: 'Lokartha is built exclusively to strengthen local livelihoods—connecting you directly with verified artisans, farmers, FPOs, women’s self-help groups, and local service providers near your DIGIPIN neighbourhood.',
        },
        {
          q: 'Why is LOKATION spelled with a "K" and how does DIGIPIN work?',
          a: 'LOKATION combines "Loka" (people/world) with precision location. By using India’s alphanumeric DIGIPIN digital addressing grid, help, volunteers, and orders reach exact rural courtyards and urban doorsteps.',
        },
        {
          q: 'Does Sevagraha charge a fee on charity donations?',
          a: 'No. Sevartha carries a 0% platform fee for charitable donations and volunteering. Only standard RBI payment gateway settlement charges apply where applicable, disclosed transparently.',
        },
        {
          q: 'How is my personal data protected under Indian law?',
          a: 'Sevagraha is engineered for India’s DPDP Act 2023: clear consent in your preferred language, strict India data residency, no Aadhaar storage, and zero use of personal or cultural data for targeted advertising.',
        },
      ],
    },
    finalCta: {
      title: 'Be Part of India’s Unified Movement of Service & Livelihood.',
      subtitle:
        'Join the early-access waitlist as a citizen, NGO, local seller, volunteer, CSR leader, or civic partner.',
      placeholderName: 'Your full name or organisation',
      placeholderContact: 'Mobile number (+91) or email',
      roleLabel: 'I want to join as',
      submitBtn: 'Join Early Access',
      whatsappBtn: 'Chat on WhatsApp',
    },
    footer: {
      tagline: 'One Nation. One Application. Seva + Artha + LOKATION.',
      legalNote: 'Legal entity, 80G/FCRA disclosures & CIN registration details published upon incorporation.',
      grievance: 'Grievance Officer & Data Protection Desk: grievance@sevagraha.in (Placeholder Desk)',
    },
  },
  hi: {
    nav: {
      problem: 'सेवाग्रह क्यों',
      pillars: 'तीन स्तंभ',
      lokation: 'LOKATION',
      trust: 'विश्वास व पारदर्शिता',
      partners: 'साझेदार',
      faq: 'सवाल-जवाब',
      waitlist: 'अर्ली एक्सेस से जुड़ें',
      templates: 'पेज टेम्पलेट्स',
    },
    hero: {
      eyebrow: 'सेवा + अर्थ + LOKATION • एक राष्ट्र, एक एप्लिकेशन',
      headline: 'एक राष्ट्र। एक ऐप। भलाई करने के अनगिनत रास्ते।',
      subline:
        'सेवार्थ के साथ सत्यापित दान व सेवा करें, लोकार्थ से स्थानीय कारीगरों व किसानों से जुड़ें, और LOKATION के माध्यम से अपने DIGIPIN मोहल्ले तक सहायता पहुँचाएँ।',
      earlyAccessCta: 'अर्ली एक्सेस से जुड़ें',
      appStore: 'App Store (लॉन्च शीघ्र)',
      playStore: 'Google Play (लॉन्च शीघ्र)',
      tickerLabel: 'लॉन्च-पूर्व स्थिति (लाइव आँकड़े लॉन्च के साथ प्रारंभ होंगे)',
      tickerItems: [
        { label: 'सत्यापित संस्थाएँ', value: 'लॉन्च हेतु तैयार', note: 'NGO पंजीकरण प्रारंभ' },
        { label: 'स्थानीय विक्रेता व SHG', value: 'सीधा बाज़ार', note: 'स्थानीय आजीविका मॉडल' },
        { label: 'LOKATION ग्रिड', value: 'DIGIPIN सक्षम', note: 'घर-दहलीज़ तक सटीकता' },
        { label: 'दान पर प्लेटफ़ॉर्म शुल्क', value: '0% शुल्क', note: 'पूर्ण पारदर्शी लेखा' },
      ],
    },
    problem: {
      eyebrow: 'वर्तमान चुनौती',
      title: 'नेक इरादे बिखरे हुए ऐप्स में खोने नहीं चाहिए।',
      subtitle:
        'आज नागरिकों को अविश्वसनीय दान लिंक मिलते हैं और भारत के कारीगर, किसान व महिला स्वयं सहायता समूह बड़े प्लेटफ़ॉर्म की भीड़ में ओझल रह जाते हैं।',
      fragmentedTitle: 'आज की बिखरी व्यवस्था',
      fragmentedPoints: [
        'बिना सत्यापन वाले दान अभियान और खर्च की अस्पष्टता',
        'बिचौलियों व भारी कमीशन के कारण स्थानीय कारीगरों और किसानों का नुकसान',
        'स्वयंसेवकों को अपने ही मोहल्ले की ज़रूरतों की जानकारी न मिलना',
        'अधूरे पतों के कारण सही दरवाज़े तक मदद न पहुँच पाना',
      ],
      unifiedTitle: 'सेवाग्रह में एकीकृत समाधान',
      unifiedPoints: [
        'एक विश्वसनीय ऐप में सेवार्थ (दान), लोकार्थ (व्यापार) और LOKATION का संगम',
        'DIGIPIN ग्रिड से हर दाता, स्वयंसेवक, NGO और कारीगर की सटीक लोकेशन',
        'दान की रसीद से लेकर ज़मीनी असर तक पूरी ट्रैकिंग',
        'हिंदी, अंग्रेज़ी व सभी प्रमुख भारतीय भाषाओं में सरल अनुभव',
      ],
    },
    pillars: {
      eyebrow: 'सेवा + अर्थ + लोकेशन',
      title: 'तीन जुड़े हुए स्तंभ। एक राष्ट्रीय विश्वास।',
      subtitle: 'ऐप का लाइव अनुभव देखने के लिए किसी भी स्तंभ पर क्लिक करें।',
      items: [
        {
          id: 'sevartha',
          name: 'सेवार्थ (SEVARTHA)',
          rootMeaning: 'निःस्वार्थ सेवा + सार्थक उद्देश्य',
          accent: '#2E8B57',
          tagline: 'सत्यापित दान, स्वयंसेवा और ज़मीनी प्रभाव',
          description:
            'सत्यापित NGO, सामुदायिक रसोई और स्थानीय अभियानों को खोजें। धन, सामग्री, समय या कौशल का योगदान दें और हर कदम पर उसका असर देखें।',
          cta: 'उदाहरण अभियान देखें',
          metricsLabel: 'दान पर 0% प्लेटफ़ॉर्म शुल्क',
        },
        {
          id: 'lokartha',
          name: 'लोकार्थ (LOKARTHA)',
          rootMeaning: 'लोक (जनता) + अर्थ (आजीविका)',
          accent: '#C85A32',
          tagline: 'स्थानीय कारीगरों व किसानों को सशक्त बनाने वाला बाज़ार',
          description:
            'अपने आसपास के कारीगरों, किसानों, FPO और महिला स्वयं सहायता समूहों से सीधे खरीदें—ताकि हर खरीदारी किसी स्थानीय परिवार की आजीविका बढ़ाए।',
          cta: 'उदाहरण विक्रेता देखें',
          metricsLabel: 'स्थानीय विक्रेता को सीधा भुगतान',
        },
        {
          id: 'lokation',
          name: 'LOKATION',
          rootMeaning: 'DIGIPIN डिजिटल पता ग्रिड पर आधारित',
          accent: '#1E2A5A',
          tagline: 'मोहल्ले और दहलीज़ तक सटीक मानचित्र',
          description:
            'भारत के DIGIPIN ग्रिड पर बना LOKATION नक्शा पास के अभियान, ज़रूरतें, स्वयंसेवक और स्थानीय विक्रेता एक साथ दिखाता है।',
          cta: 'LOKATION नक्शा देखें',
          metricsLabel: '4m × 4m DIGIPIN सटीकता',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'कार्यप्रणाली',
      title: 'भावना से प्रभाव तक तीन सरल कदम।',
      steps: [
        {
          step: '01',
          title: 'LOKATION से आसपास खोजें',
          sanskrit: 'लोक • आपके मोहल्ले में',
          body: 'अपने DIGIPIN क्षेत्र में सत्यापित NGO, स्थानीय ज़रूरतें, किसान, कारीगर और सेवा अभियान देखें।',
        },
        {
          step: '02',
          title: 'एक टैप में दान या खरीदारी करें',
          sanskrit: 'सेवा या अर्थ • एकीकृत मंच',
          body: 'सेवार्थ से धन, समय या सामग्री दें—या लोकार्थ से UPI द्वारा स्थानीय उत्पादों की खरीदारी करें।',
        },
        {
          step: '03',
          title: 'सत्यापित ज़मीनी असर देखें',
          sanskrit: 'प्रमाण • पारदर्शिता',
          body: 'तुरंत रसीद, पात्र कर प्रमाणपत्र और लाइव अपडेट के साथ जानें कि आपके योगदान से क्या बदला।',
        },
      ],
    },
    lokation: {
      eyebrow: 'LOKATION + GeoAI तकनीक',
      title: 'GeoAI सटीकता: मदद सही दहलीज़ तक पहुँचे।',
      subtitle:
        'सामान्य पिनकोड बहुत बड़े होते हैं। LOKATION, GeoAI और DIGIPIN मिलकर हर गाँव, तांडा और शहरी वार्ड में ज़रूरतों के हॉटस्पॉट पहचानते हैं और नज़दीकी स्वयंसेवकों व कारीगरों को जोड़ते हैं।',
      precisionLine: 'नीचे दिए गए नमूना लेयर्स (Causes, Needs, Volunteers, Sellers) बदलकर देखें।',
      layers: {
        causes: 'अभियान (Causes)',
        needs: 'ज़रूरतें (Needs)',
        volunteers: 'स्वयंसेवक (Volunteers)',
        sellers: 'विक्रेता (Sellers)',
      },
    },
    trust: {
      eyebrow: 'हमारी सबसे बड़ी शक्ति',
      title: 'अटूट जन-विश्वास के लिए निर्मित।',
      subtitle:
        'जब हर नागरिक को अपने पैसे, सामग्री और डेटा की सुरक्षा का पूरा भरोसा हो, तभी सेवा और स्वदेशी व्यापार राष्ट्रीय आंदोलन बनते हैं।',
      pillars: [
        {
          title: 'बहु-स्तरीय NGO व अभियान सत्यापन',
          detail: 'प्रत्येक संस्था का पंजीकरण, DigiLocker पहचान और Bot + मानव समीक्षा के बाद ही प्रकाशन।',
        },
        {
          title: 'UPI व RBI-अधिकृत भुगतान प्रणाली',
          detail: 'सीधा सुरक्षित भुगतान, तुरंत रसीद और पात्र संस्थाओं हेतु 80G प्रमाणपत्र।',
        },
        {
          title: 'अंत-से-अंत तक धन की निगरानी',
          detail: 'दान की हर राशि का उपयोग स्वतंत्र जांच और पारदर्शी माइलस्टोन के साथ।',
        },
        {
          title: 'DPDP अधिनियम 2023 डेटा गोपनीयता',
          detail: 'आपकी भाषा में स्पष्ट सहमति, भारत में डेटा संग्रहण, और विज्ञापनों के लिए कोई डेटा बिक्री नहीं।',
        },
      ],
    },
    stories: {
      eyebrow: 'प्रेरक प्रारूप (लॉन्च-पूर्व उदाहरण)',
      title: 'गरिमा, स्वावलंबन और मुस्कान की कहानियाँ।',
      disclaimer:
        'नोट: हमारी सत्यनिष्ठा नीति के अनुसार कोई मनगढ़ंत आँकड़े या झूठे प्रशंसापत्र नहीं दिखाए गए हैं। नीचे लॉन्च-पूर्व उदाहरण टेम्पलेट्स हैं।',
      cards: [
        {
          type: 'अभियान टेम्पलेट • सेवार्थ',
          name: 'अन्नपूर्णा सामुदायिक रसोई (उदाहरण)',
          place: 'जयनगर, बेंगलुरु • DIGIPIN 48K-9P2-7M1X',
          image: `${import.meta.env.BASE_URL}images/sevartha-kitchen.jpg`,
          alt: 'सामुदायिक रसोई में मुस्कुराते हुए भोजन परोसते भारतीय स्वयंसेवक',
          beforeAfter: 'प्रारूप: दैनिक भोजन आवश्यकता → 24 स्थानीय स्वयंसेवकों का जुड़ाव',
          story: 'कैसे एक स्थानीय रसोई अनाज दान, स्वयंसेवकों और पारदर्शी भोजन रिपोर्ट को एक मंच पर जोड़ती है।',
          templateKey: 'cause',
        },
        {
          type: 'विक्रेता टेम्पलेट • लोकार्थ',
          name: 'कावेरी महिला हैंडलूम SHG (उदाहरण)',
          place: 'चन्नपटना, कर्नाटक • DIGIPIN 39A-4D7-2K8R',
          image: `${import.meta.env.BASE_URL}images/lokartha-artisan.jpg`,
          alt: 'कार्यशाला में हस्तनिर्मित वस्त्र और मिट्टी के बर्तन दिखाती गर्वित भारतीय महिला कारीगर',
          beforeAfter: 'प्रारूप: कारीगर कार्यशाला → सीधे स्थानीय व शहरी ग्राहक',
          story: 'कैसे 18 महिला बुनकर बिना बिचौलियों के अपने उत्पाद बेचकर पूरा मूल्य प्राप्त करती हैं।',
          templateKey: 'seller',
        },
        {
          type: 'प्रभाव कथा टेम्पलेट • किसान FPO',
          name: 'सह्याद्रि जैविक किसान समूह (उदाहरण)',
          place: 'मुलशी, महाराष्ट्र • DIGIPIN 54J-2C8-1P3T',
          image: `${import.meta.env.BASE_URL}images/farmer-shg.jpg`,
          alt: 'ताज़ी जैविक उपज के साथ मुस्कुराते भारतीय किसान',
          beforeAfter: 'प्रारूप: खेत की उपज → सीधे मोहल्ले के परिवारों तक',
          story: 'कैसे छोटे किसान अपनी ताज़ी जैविक उपज सीधे आसपास की सोसायटियों तक पहुँचाते हैं।',
          templateKey: 'story',
        },
      ],
    },
    partners: {
      eyebrow: 'सहभागिता',
      title: 'हर सहयोगी के लिए समर्पित मार्ग।',
      subtitle: 'चाहे आप NGO चलाते हों, कारीगर हों, CSR टीम हों या प्रशासनिक अधिकारी—सेवाग्रह आपके लिए तैयार है।',
      tracks: [
        { id: 'ngo', title: 'NGO, ट्रस्ट व मंदिर', benefit: '0% शुल्क दान, QR स्वयंसेवक उपस्थिति व सत्यापित बैज।', cta: 'NGO पंजीकरण करें' },
        { id: 'seller', title: 'कारीगर, किसान व SHG', benefit: 'सीधा UPI भुगतान और LOKATION पर स्थानीय ग्राहक।', cta: 'विक्रेता बनें' },
        { id: 'volunteer', title: 'स्वयंसेवक व युवा', benefit: 'अपने आसपास सेवा अवसर खोजें और प्रमाणपत्र पाएँ।', cta: 'स्वयंसेवक बनें' },
        { id: 'csr', title: 'कॉर्पोरेट CSR व फाउंडेशन', benefit: 'DIGIPIN-आधारित प्रभाव रिपोर्ट और सत्यापित NGO मिलान।', cta: 'CSR साझेदारी करें' },
        { id: 'govt', title: 'सरकारी व स्थानीय निकाय', benefit: 'सत्यापित विभाग पृष्ठ, योजना जानकारी और नागरिक जुड़ाव।', cta: 'विभाग जोड़ें' },
      ],
    },
    showcase: {
      eyebrow: 'हर भारतीय स्मार्टफोन के लिए',
      title: 'बहुभाषी, वॉइस-सक्षम और सर्वसुलभ।',
      subtitle: 'कमज़ोर 4G नेटवर्क पर भी तेज़ चलने वाला, बड़ी स्क्रीन व उच्च कंट्रास्ट वाला डिज़ाइन।',
      screens: [
        { id: 'donate', label: 'सेवार्थ दान फ्लो', desc: 'तुरंत रसीद व लाइव असर के साथ एक-टैप UPI दान।' },
        { id: 'impact', label: 'प्रभाव लेजर', desc: 'आपके दान, सेवा घंटे और स्थानीय खरीदारी का संकलित विवरण।' },
        { id: 'store', label: 'लोकार्थ बाज़ार', desc: 'दूरी व शिल्प के अनुसार सत्यापित कारीगर और किसान।' },
        { id: 'map', label: 'LOKATION DIGIPIN', desc: '4m × 4m ग्रिड पर अभियान, ज़रूरतें, स्वयंसेवक व विक्रेता।' },
      ],
      languages: ['English', 'हिन्दी', 'ಕನ್ನಡ', 'தமிழ்', 'తెలుగు', 'मराठी', 'বাংলা', 'ગુજરાતી'],
    },
    team: {
      eyebrow: 'दृष्टि और नेतृत्व',
      title: 'जन-विश्वास और सेवा भाव से प्रेरित।',
      mission:
        'हमारा लक्ष्य स्पष्ट है: भारत की उदारता और स्थानीय उद्यमशीलता को एक पारदर्शी डिजिटल आधार पर जोड़ना—जहाँ हर रुपया, हर कौशल और हर आजीविका सम्मानित हो।',
    },
    press: {
      eyebrow: 'साझेदार व मान्यता',
      title: 'राष्ट्रीय साझेदारियाँ शीघ्र प्रारंभ।',
      note: 'लॉन्च-पूर्व प्रतिबद्धता: सेवाग्रह केवल वास्तविक और सत्यापित साझेदारों के लोगो प्रदर्शित करता है।',
    },
    faq: {
      eyebrow: 'स्पष्ट उत्तर',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      items: [
        {
          q: 'सेवाग्रह सेवार्थ दान की विश्वसनीयता कैसे सुनिश्चित करता है?',
          a: 'हर NGO का पंजीकरण, प्रशासक का DigiLocker सत्यापन और Bot + मानव जांच होती है। भुगतान RBI-अधिकृत गेटवे से होता है।',
        },
        {
          q: 'लोकार्थ सामान्य ई-कॉमर्स से कैसे अलग है?',
          a: 'लोकार्थ केवल स्थानीय कारीगरों, किसानों, FPO और महिला समूहों की आजीविका बढ़ाने के लिए बना है।',
        },
        {
          q: 'LOKATION में "K" और DIGIPIN का क्या महत्व है?',
          a: 'LOKATION "लोक" और सटीक लोकेशन का संगम है। DIGIPIN ग्रिड से सहायता ठीक घर या चौपाल तक पहुँचती है।',
        },
        {
          q: 'क्या दान पर कोई प्लेटफ़ॉर्म शुल्क लगता है?',
          a: 'नहीं। सेवार्थ दान और स्वयंसेवा पर 0% प्लेटफ़ॉर्म शुल्क है।',
        },
        {
          q: 'मेरा डेटा कैसे सुरक्षित रहता है?',
          a: 'DPDP अधिनियम 2023 के अनुरूप—डेटा केवल भारत में रहता है और विज्ञापनों के लिए कभी उपयोग नहीं होता।',
        },
      ],
    },
    finalCta: {
      title: 'सेवा और स्वावलंबन के राष्ट्रीय आंदोलन से जुड़ें।',
      subtitle: 'नागरिक, NGO, स्थानीय विक्रेता, स्वयंसेवक या CSR साझेदार के रूप में अर्ली एक्सेस में शामिल हों।',
      placeholderName: 'आपका नाम या संस्था का नाम',
      placeholderContact: 'मोबाइल नंबर (+91) या ईमेल',
      roleLabel: 'मेरी भूमिका',
      submitBtn: 'अर्ली एक्सेस प्राप्त करें',
      whatsappBtn: 'WhatsApp पर बात करें',
    },
    footer: {
      tagline: 'एक राष्ट्र। एक ऐप। सेवा + अर्थ + LOKATION।',
      legalNote: 'विधिक पंजीकरण, 80G/FCRA एवं संस्थागत विवरण औपचारिक निगमन के साथ प्रकाशित किए जाएँगे।',
      grievance: 'शिकायत अधिकारी एवं डेटा सुरक्षा: grievance@sevagraha.in (प्रारूप संपर्क)',
    },
  },
};
