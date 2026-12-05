import {
  BadgeCheck,
  BarChart3,
  BookOpenCheck,
  Briefcase,
  Compass,
  FileCheck2,
  Handshake,
  Landmark,
  MessagesSquare,
  ReceiptText,
  Scale,
  ScanSearch,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';

export const services = [
  {
    id: 'income-tax',
    number: '01',
    title: 'Income Tax & Taxation',
    icon: Landmark,
    description:
      'Thoughtful tax planning, computation and filing support for individuals, professionals and businesses.',
    includes: ['Return planning', 'Advance tax', 'Notices & assessments'],
  },
  {
    id: 'gst',
    number: '02',
    title: 'GST Registration & Compliance',
    icon: ReceiptText,
    description:
      'Registration, periodic returns, reconciliation and ongoing GST compliance support for your business.',
    includes: ['New registration', 'Monthly & quarterly returns', 'Input credit review'],
  },
  {
    id: 'itr',
    number: '03',
    title: 'Tax Return Filing',
    icon: FileCheck2,
    description:
      'Accurate, document-led preparation and e-filing of income tax returns, completed with care and clarity.',
    includes: ['ITR preparation', 'Document review', 'E-filing support'],
  },
  {
    id: 'accounting',
    number: '04',
    title: 'Accounting & Bookkeeping',
    icon: BookOpenCheck,
    description:
      'Well-organised books, regular reconciliations and management information that keeps you informed.',
    includes: ['Day-to-day bookkeeping', 'Bank reconciliation', 'MIS reports'],
  },
  {
    id: 'audit',
    number: '05',
    title: 'Auditing & Assurance',
    icon: BadgeCheck,
    description:
      'Independent audit and assurance support with a clear, risk-based approach and constructive reporting.',
    includes: ['Statutory audit', 'Tax audit', 'Internal review'],
  },
  {
    id: 'financial-planning',
    number: '06',
    title: 'Financial Planning',
    icon: TrendingUp,
    description:
      'Practical financial planning for individuals and business owners, aligned with real-life priorities.',
    includes: ['Cash-flow planning', 'Goal-based planning', 'Periodic review'],
  },
  {
    id: 'business-advisory',
    number: '07',
    title: 'Business Advisory',
    icon: Briefcase,
    description:
      'Decision support on business structure, working capital, growth and day-to-day financial management.',
    includes: ['Business structuring', 'Working capital', 'Process improvement'],
  },
  {
    id: 'financial-reporting',
    number: '08',
    title: 'Financial Reporting',
    icon: BarChart3,
    description:
      'Clear, compliant financial statements and reporting packs that give you a reliable view of performance.',
    includes: ['Financial statements', 'Reporting support', 'Periodic reviews'],
  },
  {
    id: 'risk-management',
    number: '09',
    title: 'Risk Management',
    icon: ShieldCheck,
    description:
      'Identify, assess and manage financial and compliance risks before they become business disruptions.',
    includes: ['Risk assessment', 'Internal controls', 'Compliance calendars'],
  },
  {
    id: 'regulatory-compliance',
    number: '10',
    title: 'Regulatory Compliance',
    icon: Scale,
    description:
      'Stay current with statutory filings and regulatory requirements through organised, proactive support.',
    includes: ['ROC filings', 'TDS compliance', 'Compliance tracking'],
  },
];

export const values = [
  {
    id: 'professional-approach',
    title: 'Professional Approach',
    icon: BadgeCheck,
    description:
      'Careful, standards-led work with a clear scope, defined timelines and considered advice.',
  },
  {
    id: 'reliable-guidance',
    title: 'Reliable Financial Guidance',
    icon: Compass,
    description:
      'Practical direction grounded in your numbers, your obligations and your long-term priorities.',
  },
  {
    id: 'transparent-communication',
    title: 'Transparent Communication',
    icon: MessagesSquare,
    description:
      'Straightforward conversations, clear explanations and no avoidable surprises along the way.',
  },
  {
    id: 'client-focused',
    title: 'Client-Focused Solutions',
    icon: Target,
    description:
      'Every engagement begins with listening, so the work reflects your actual needs and context.',
  },
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    icon: ScanSearch,
    description:
      'A document-led review process designed to catch the small issues that can create bigger problems.',
  },
  {
    id: 'long-term',
    title: 'Long-Term Professional Relationships',
    icon: Handshake,
    description:
      'We aim to be a dependable financial sounding board through every stage of your journey.',
  },
];

export const processSteps = [
  { number: '01', title: 'Listen', text: 'Understand your requirement and current position.' },
  { number: '02', title: 'Review', text: 'Examine records, obligations and relevant details.' },
  { number: '03', title: 'Advise', text: 'Share clear options and a practical way forward.' },
  { number: '04', title: 'Support', text: 'Stay available through filing, follow-up and review.' },
];

export const galleryItems = [
  {
    id: 'exterior',
    src: '/images/office/office-exterior-1600.webp',
    srcSet:
      '/images/office/office-exterior-800.webp 800w, /images/office/office-exterior-1600.webp 1600w',
    alt: 'Sushant Sharma & Co. office exterior with the firm signage in Mukerian, Punjab',
    caption: 'Our office in Mukerian',
    label: 'Exterior',
    aspect: 'wide',
  },
  {
    id: 'consultation',
    src: '/images/office/office-consultation-1600.webp',
    srcSet:
      '/images/office/office-consultation-800.webp 800w, /images/office/office-consultation-1600.webp 1600w',
    alt: 'Consultation desk and professional workspace inside Sushant Sharma & Co.',
    caption: 'A considered space for client conversations',
    label: 'Workspace',
    aspect: 'landscape',
  },
  {
    id: 'library',
    src: '/images/office/office-library-1600.webp',
    srcSet:
      '/images/office/office-library-800.webp 800w, /images/office/office-library-1600.webp 1600w',
    alt: 'Bookshelf with tax and accounting reference material and professional recognitions',
    caption: 'Reference material and professional recognitions',
    label: 'Library',
    aspect: 'landscape',
  },
  {
    id: 'signboard',
    src: '/images/office/office-signboard-1600.webp',
    srcSet:
      '/images/office/office-signboard-800.webp 800w, /images/office/office-signboard-1600.webp 1600w',
    alt: 'Sushant Sharma & Co. Chartered Accountants signboard with contact number',
    caption: 'Chartered Accountants, Mukerian',
    label: 'Identity',
    aspect: 'portrait',
  },
  {
    id: 'building',
    src: '/images/office/office-building-1600.webp',
    srcSet:
      '/images/office/office-building-800.webp 800w, /images/office/office-building-1600.webp 1600w',
    alt: 'Street-facing view of the Sushant Sharma & Co. office building',
    caption: 'A familiar local presence in Mukerian',
    label: 'Location',
    aspect: 'landscape',
  },
  {
    id: 'entrance',
    src: '/images/office/office-entrance-1600.webp',
    srcSet:
      '/images/office/office-entrance-800.webp 800w, /images/office/office-entrance-1600.webp 1600w',
    alt: 'Plant-lined entrance walkway leading to the Sushant Sharma & Co. office',
    caption: 'The entrance to our office',
    label: 'Entrance',
    aspect: 'portrait',
  },
  {
    id: 'workspace',
    src: '/images/office/office-workspace-1600.webp',
    srcSet:
      '/images/office/office-workspace-800.webp 800w, /images/office/office-workspace-1600.webp 1600w',
    alt: 'Another view of the professional workspace and reference library at Sushant Sharma & Co.',
    caption: 'A working practice, built around detail',
    label: 'Practice',
    aspect: 'landscape',
  },
  {
    id: 'interior',
    src: '/images/office/office-interior-1600.webp',
    srcSet:
      '/images/office/office-interior-800.webp 800w, /images/office/office-interior-1600.webp 1600w',
    alt: 'Wide interior view of the Sushant Sharma & Co. office',
    caption: 'Inside the Sushant Sharma & Co. office',
    label: 'Interior',
    aspect: 'landscape',
  },
];

export const serviceSelectOptions = services.map((service) => service.title);
