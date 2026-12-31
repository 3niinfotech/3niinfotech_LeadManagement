import {
  FiBookOpen,
  FiCheckCircle,
  FiCompass,
  FiEdit3,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiMic,
  FiShield,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';

// Strictly 1 unique usage per active image across the entire landing page (zero repetition)
export const LANDING_IMAGES = {
  heroCampus: '/assets/landing/hero-campus.jpg', // Hero showcase banner only
  passportsTickets: '/assets/landing/passports-tickets.png', // Coaching intro tile badge only
  visaDepartures: '/assets/landing/visa-departures.jpg', // Services Student Visa card only
  visaWork: '/assets/landing/visa-work.jpg', // Services Work & Post-Study card only
  whyUsTravelers: '/assets/landing/traveler-blue-arch.png', // Why Choose Us right cutout visual only
  planeWorld: '/assets/landing/plane-world.png', // Destinations split-header plane visual only
  traveler: '/assets/landing/student-traveler.png', // Consultation form visual only
  skyline: '/assets/landing/skyline-silhouette.png', // Footer silhouette only
};

export const WHY_CHOOSE_FEATURES = [
  {
    key: 'audit',
    title: 'Counsellor-Reviewed Files',
    description:
      'Every university shortlist, SOP, and sponsor financial file undergoes senior verification before embassy submission.',
    highlight: 'Entry criteria, gap justification & SOP audit',
    icon: FiShield,
  },
  {
    key: 'checklists',
    title: 'Step-by-Step Checklists',
    description:
      'Track conditional offers, tuition receipts, medicals, and biometric bookings against your intake schedule.',
    highlight: 'Offer deadlines, GIC & biometric readiness',
    icon: FiCheckCircle,
  },
  {
    key: 'arrival',
    title: 'Dedicated Arrival Care',
    description:
      '1-on-1 mock visa interviews paired with pre-departure accommodation, forex, and transit orientation.',
    highlight: 'Mock visa interviews & arrival guide',
    icon: FiCompass,
  },
  {
    key: 'portal',
    title: 'Tracked Milestones',
    description:
      'Enrolled students receive private access from their counsellor to follow university responses, fee receipts, and visa milestones.',
    highlight: 'Real-time case updates & receipts',
    icon: FiLayers,
  },
];

export const COACHING_PROGRAMS = [
  {
    title: 'IELTS Coaching',
    tag: 'Academic & General',
    courseValue: 'IELTS Coaching',
    description:
      'Comprehensive Academic and General Training modules with weekly mock evaluations and 1-on-1 speaking feedback.',
    icon: FiBookOpen,
  },
  {
    title: 'TOEFL Preparation',
    tag: 'iBT Workshops',
    courseValue: 'TOEFL Preparation',
    description:
      'Focused reading, listening, speaking, and academic writing workshops tailored for North American universities.',
    icon: FiEdit3,
  },
  {
    title: 'PTE Academic',
    tag: 'AI Mock Scoring',
    courseValue: 'PTE Academic',
    description:
      'Targeted AI-scoring strategies, fluency practice, and timed computer-based mock exams for rapid band improvement.',
    icon: FiTrendingUp,
  },
  {
    title: 'Duolingo English Test',
    tag: 'Fast Track',
    courseValue: 'Duolingo English Test',
    description:
      'Accelerated preparation for adaptive online English testing accepted by leading international campuses.',
    icon: FiGlobe,
  },
  {
    title: 'SOP & Interview Prep',
    tag: '1-on-1 Review',
    courseValue: 'SOP & Interview Prep',
    description:
      'Guided Statement of Purpose editing and realistic mock embassy visa interviews with senior counsellors.',
    icon: FiMic,
  },
];

export const SECONDARY_SERVICES = [
  {
    key: 'admissions',
    title: 'University Admissions',
    courseValue: 'University Admissions',
    description: 'Direct university applications, scholarship matching, and conditional offer follow-ups.',
    icon: FiFileText,
  },
  {
    key: 'family',
    title: 'Family & Spouse Visa',
    courseValue: 'Family & Dependant Visa',
    description: 'Spouse open-work permits and dependant filing aligned with your primary study visa.',
    icon: FiUsers,
  },
  {
    key: 'visitor',
    title: 'Parent & Tourist Visa',
    courseValue: 'Parent & Tourist Visa',
    description: 'Convocation travel and family visitor visa applications with full itinerary review.',
    icon: FiCompass,
  },
];

export const DESTINATION_CATALOG = {
  canada: {
    blurb: 'Co-op degrees, SDS study permits, and post-graduation work pathways.',
    image: '/assets/landing/dest-canada.jpg',
    objectPosition: 'object-center',
    flagType: 'CA',
  },
  'united kingdom': {
    blurb: 'One-year Master’s degrees, Russell Group campuses, and Graduate Route PSW.',
    image: '/assets/landing/dest-uk.jpg',
    objectPosition: 'object-[50%_26%]',
    flagType: 'UK',
  },
  'united states': {
    blurb: 'STEM-designated degrees, F-1 OPT work options, and research assistantships.',
    image: '/assets/landing/dest-usa.jpg',
    objectPosition: 'object-center',
    flagType: 'US',
  },
  australia: {
    blurb: 'Group of Eight universities, Subclass 500 visas, and post-study stay rights.',
    image: '/assets/landing/dest-australia.jpg',
    objectPosition: 'object-center',
    flagType: 'AU',
  },
  germany: {
    blurb: 'Low-tuition public STEM universities, blocked account setup, and EU careers.',
    image: '/assets/landing/dest-germany.jpg',
    objectPosition: 'object-center',
    flagType: 'DE',
  },
  ireland: {
    blurb: 'European tech-hub campuses, one-year postgraduate tracks, and stay-back visas.',
    image: '/assets/landing/dest-ireland.jpg',
    objectPosition: 'object-center',
    flagType: 'IE',
  },
  'new zealand': {
    blurb: 'Applied research institutions and post-study work pathways across major cities.',
    image: '/assets/landing/dest-nz.jpg',
    objectPosition: 'object-[50%_28%]',
    flagType: 'NZ',
  },
};

export const FALLBACK_DESTINATIONS = [
  { id: 'fallback-ca', name: 'Canada', code: 'CA' },
  { id: 'fallback-uk', name: 'United Kingdom', code: 'UK' },
  { id: 'fallback-us', name: 'United States', code: 'US' },
  { id: 'fallback-au', name: 'Australia', code: 'AU' },
  { id: 'fallback-de', name: 'Germany', code: 'DE' },
];

export const DESTINATION_PRIORITY_ORDER = [
  'canada',
  'united kingdom',
  'united states',
  'australia',
  'germany',
  'ireland',
  'new zealand',
];

export const VISA_GUIDES = [
  {
    id: 'student-vs-work',
    num: '01',
    badgeSub: 'Guide',
    readTime: '5 min read',
    category: 'ADMISSIONS & VISA',
    tag: 'PLANNING GUIDE',
    image: '/assets/landing/guide-intake.jpg',
    title: 'Student Visa vs. Post-Study Work: Planning Your Intake',
    summary:
      'Compare university admission timelines, tuition deposit windows, and stay-back eligibility before locking your intake.',
    badgeTitle: 'Intake Timeline Planner',
    badgeMetrics: ['Sep / Jan Intakes', 'GIC & Tuition Prep', 'PSW Stay Eligibility'],
    highlights: [
      'Shortlist accredited universities 6 to 9 months ahead of September or January intakes.',
      'Prepare tuition deposit funds, GIC/blocked accounts, and education loan sanction letters early.',
      'Check country-specific post-study work rules (PGWP, Graduate Route, OPT) before locking your program.',
    ],
  },
  {
    id: 'avoid-mistakes',
    num: '02',
    badgeSub: 'Audit',
    readTime: '4 min read',
    category: 'VISA CHECKLIST',
    tag: 'FILING AUDIT',
    image: '/assets/landing/guide-checklist.jpg',
    title: 'How to Prevent Common Visa Application Delays',
    summary:
      'Avoid processing setbacks caused by mismatched sponsor affidavits, weak SOP narratives, or late biometric bookings.',
    badgeTitle: 'Pre-Filing Quality Audit',
    badgeMetrics: ['Sponsor ITR Verified', 'SOP Alignment Check', 'Biometric Readiness'],
    highlights: [
      'Ensure bank balance certificates match sponsor income tax filings without unexplained lump-sum deposits.',
      'Write a clear, genuine Statement of Purpose connecting past academics to future career plans.',
      'Double-check passport validity, academic transcript notarization, and official English score validity.',
    ],
  },
  {
    id: 'financial-docs',
    num: '03',
    badgeSub: 'Funds',
    readTime: '6 min read',
    category: 'FINANCE & GIC',
    tag: 'FUNDING GUIDE',
    image: '/assets/landing/guide-finance.jpg',
    title: 'Preparing GIC, Blocked Accounts & Education Loans',
    summary:
      'Structure liquid funds, sponsor income tax proofs, and bank sanction letters to meet strict embassy solvency checks.',
    badgeTitle: 'Financial File Checklist',
    badgeMetrics: ['GIC & Blocked Accounts', 'Sanction Letters', '3-Year ITR Alignment'],
    highlights: [
      'Open an approved GIC or German blocked account at least 4 weeks ahead of visa filing.',
      'Match sponsor liquid savings certificates cleanly with CA net-worth and income tax records.',
      'Obtain university fee receipts promptly after transferring your first-semester tuition deposit.',
    ],
  },
  {
    id: 'visa-interview',
    num: '04',
    badgeSub: 'Prep',
    readTime: '4 min read',
    category: 'INTERVIEW CARE',
    tag: 'EMBASSY PREP',
    image: '/assets/landing/guide-interview.jpg',
    title: 'Essential Checks Before Your Visa Biometrics & Interview',
    summary:
      'Walk through embassy officer questions, genuine-student intent answers, and final travel folder organization.',
    badgeTitle: 'Interview Readiness Plan',
    badgeMetrics: ['1-on-1 Mock Rounds', 'Course Intent Clarity', 'Flight Folder Check'],
    highlights: [
      'Practice concise answers covering why you selected the specific university, curriculum, and country.',
      'Carry original academic mark sheets, offer letters, fee receipts, and financial sponsor letters cleanly tabbed.',
      'Confirm TB medical clearance, biometrics appointment slip, and passport validity exceed stay duration.',
    ],
  },
];

export const PROGRAM_OPTIONS = [
  { value: 'Student Visa', label: 'Student Visa' },
  { value: 'University Admissions', label: 'University Admissions' },
  { value: 'IELTS Coaching', label: 'IELTS Coaching' },
  { value: 'TOEFL Preparation', label: 'TOEFL Preparation' },
  { value: 'PTE Academic', label: 'PTE Academic' },
  { value: 'Duolingo English Test', label: 'Duolingo English Test' },
  { value: 'SOP & Interview Prep', label: 'SOP & Interview Prep' },
  { value: 'Work & Post-Study Visa', label: 'Work & Post-Study Visa' },
  { value: 'Family & Dependant Visa', label: 'Family & Spouse Visa' },
  { value: 'Parent & Tourist Visa', label: 'Parent & Tourist Visa' },
];

export const TIME_SLOT_OPTIONS = [
  { value: '', label: 'Anytime' },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:30', label: '11:30 AM' },
  { value: '14:00', label: '02:00 PM' },
  { value: '15:30', label: '03:30 PM' },
  { value: '17:00', label: '05:00 PM' },
];

export const LANDING_FAQS = [
  {
    id: 'when-to-start',
    question: 'When should I start preparing for my study abroad intake?',
    answer:
      'Ideally start 8 to 10 months before your target September, January, or May intake. This gives enough buffer for IELTS/PTE preparation, university offer turnaround, scholarship applications, and financial file verification.',
  },
  {
    id: 'coaching-batches',
    question: 'Do you offer both IELTS/PTE classroom batches and online coaching?',
    answer:
      'Yes. You can attend small classroom batches at our counselling centres or join live instructor-led online sessions with weekly mock tests and 1-on-1 speaking feedback.',
  },
  {
    id: 'financial-audit',
    question: 'What financial and sponsor documents do counsellors verify?',
    answer:
      'Our advisors review bank balance certificates, education loan sanction letters, GIC or blocked account setups, 3-year sponsor ITRs, and CA net-worth statements to prevent embassy objections.',
  },
  {
    id: 'portal-tracking',
    question: 'How can I track my applications and visa milestones after enrolling?',
    answer:
      'Once enrolled, your counsellor shares private login credentials so you can view shortlisted universities, track uploaded transcripts, read counsellor updates, and follow visa filing stages.',
  },
  {
    id: 'family-spouse',
    question: 'Do you assist with spouse open-work permits and parent visitor visas?',
    answer:
      'Yes. Alongside primary study permits, we handle spouse/dependant filings, post-study work permits, and convocation or parent visitor visa applications with full itinerary review.',
  },
  {
    id: 'consultation-fee',
    question: 'Is the initial profile evaluation and country counselling free?',
    answer:
      'Yes. Your first 1-on-1 profile assessment—whether online or in person at our nearest branch—is completely free with zero obligation.',
  },
];

