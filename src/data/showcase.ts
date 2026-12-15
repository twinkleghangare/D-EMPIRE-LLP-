export interface PortfolioItem {
  id: string
  title: string
  category: 'Web' | 'Mobile Apps' | 'NFC & Software'
  summary: string
  scope: string[]
  outcome: string
}

export interface ProcessStage {
  step: string
  title: string
  summary: string
  artifact: string
}

export interface TestimonialItem {
  name: string
  role: string
  quote: string
}

export interface PricingTier {
  category: 'Websites' | 'Android Apps' | 'Digital Marketing'
  name: string
  subtitle: string
  price: string
  billing: string
  highlighted?: boolean
  features: string[]
  ctaLabel: string
}

export interface GeneralFaq {
  question: string
  answer: string
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'wardcare-app',
    title: 'WardCare Nagarsevak App',
    category: 'Mobile Apps',
    summary:
      'Android application designed for civic issue reporting, resident communication, and local ward service tracking.',
    scope: ['Android UI/UX', 'Issue Tracking', 'Admin Dashboard'],
    outcome: 'Structured digital channel connecting citizens and ward representatives.',
  },
  {
    id: 'office-entry-app',
    title: 'Office Entry & Visitor System',
    category: 'Mobile Apps',
    summary:
      'Streamlined visitor check-in and staff entry logging system replacing paper registers.',
    scope: ['Mobile App', 'Entry Logs', 'Role Permissions'],
    outcome: 'Faster front-desk check-ins with searchable daily records.',
  },
  {
    id: 'nfc-review-cards',
    title: 'Smart NFC & Google Review Cards',
    category: 'NFC & Software',
    summary:
      'Tap-enabled physical business cards and Google Review cards paired with updatable digital profiles.',
    scope: ['NFC Encoding', 'Digital Profile', 'QR Fallback'],
    outcome: 'One-tap contact sharing and frictionless customer review collection.',
  },
  {
    id: 'business-websites',
    title: 'Corporate & Hospitality Websites',
    category: 'Web',
    summary:
      'Responsive static and dynamic business websites built for Pune hospitality, IT, and service brands.',
    scope: ['Responsive Web', 'On-Page SEO', 'WhatsApp Lead Flow'],
    outcome: 'Mobile-ready online presence with direct customer enquiry paths.',
  },
]

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'We understand your business model, target customers, and operational bottlenecks.',
    artifact: 'Requirement brief',
  },
  {
    step: '02',
    title: 'Plan',
    summary: 'We define clear scope, deliverables, milestones, and transparent pricing.',
    artifact: 'Project roadmap',
  },
  {
    step: '03',
    title: 'Design',
    summary: 'You review Swiss-grid layouts, typography, and mobile flows before engineering.',
    artifact: 'Interactive prototype',
  },
  {
    step: '04',
    title: 'Develop',
    summary: 'We build modular frontend, backend APIs, or Android modules tested on real phones.',
    artifact: 'Staging build',
  },
  {
    step: '05',
    title: 'Launch',
    summary: 'SSL, domain, SEO metadata, analytics, and enquiry routing are verified live.',
    artifact: 'Production release',
  },
  {
    step: '06',
    title: 'Support',
    summary: 'Post-launch monitoring, updates, and ongoing growth support as your business scales.',
    artifact: 'Maintenance SLA',
  },
]

export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Ravi Thakare',
    role: 'Manager, Hotel Shauryawada',
    quote:
      'Thanks to D EMPIRE LLP, our business now has a professional online presence. Their NFC Business Cards and Google Review setup really helped us stand out and attract more customers!',
  },
  {
    name: 'Vicky Nikam',
    role: 'Owner, Code Spider',
    quote:
      'D EMPIRE LLP built our company website with clean structure and reliable communication throughout the project.',
  },
  {
    name: 'Deccan',
    role: 'Owner, Hotel',
    quote:
      'From website to digital marketing, everything was handled by D EMPIRE LLP in a smooth, organized manner.',
  },
]

export const PRICING_TIERS: PricingTier[] = [
  {
    category: 'Websites',
    name: 'Starter Boost',
    subtitle: 'Static Website',
    price: '₹12,000',
    billing: '/ website · Billed Annually',
    features: [
      '5 Pages Static Website',
      'Mobile-First Responsive View',
      '1 Year Domain & Hosting Included',
      'Social Media & WhatsApp Integration',
      'Keyboard-Safe Enquiry Form',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Websites',
    name: 'Growth Accelerator',
    subtitle: 'Dynamic Website',
    price: '₹17,500',
    billing: '/ website · Billed Annually',
    highlighted: true,
    features: [
      '5 Pages Dynamic Website',
      'Admin Panel for Content Updates',
      'Mobile-First Responsive View',
      '1 Year Domain & Hosting Included',
      'Social Media & Lead Form Integration',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Websites',
    name: 'Market Leader',
    subtitle: 'E-commerce Website',
    price: '₹50,000',
    billing: '/ website · Billed Annually',
    features: [
      '20 Pages Dynamic E-commerce Website',
      'Admin Panel & Catalog Management',
      'Responsive Mobile & Desktop View',
      '1 Year Domain & Hosting Included',
      'Social Media & AI Chatbot Integration',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Android Apps',
    name: 'Starter Android App',
    subtitle: 'Small App',
    price: '₹30,000',
    billing: '/ app · Billed Annually',
    features: [
      'Up to 7 App Screens / Pages',
      'Clean Mobile-First UI',
      'Enquiry & Notification Support',
      'Testing on Real Android Devices',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Android Apps',
    name: 'Medium App',
    subtitle: 'Dynamic Android App',
    price: '₹50,500',
    billing: '/ app · Billed Annually',
    highlighted: true,
    features: [
      'Up to 15 Dynamic App Screens',
      'Admin Panel & API Sync',
      'Role-Based User Flows',
      'Play Store Release Support',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Android Apps',
    name: 'Market Leader App',
    subtitle: 'E-commerce / Enterprise App',
    price: '₹90,000',
    billing: '/ app · Billed Annually',
    features: [
      'Up to 20 App Screens / Pages',
      'Full E-commerce or Custom Workflow',
      'Admin Dashboard & Analytics',
      'Dedicated Post-Launch Support',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Digital Marketing',
    name: 'Starter Marketing',
    subtitle: 'Up to 3 Platforms',
    price: '₹30,000',
    billing: '/ month · Billed Quarterly',
    features: [
      'Social Media Management (8 Posts + 5 Reels/mo)',
      'SEO Strategy & Keyword Research',
      'Google Ads & Social Media Ad Campaigns',
      'Monthly Analytics Report & Bi-Weekly Call',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Digital Marketing',
    name: 'Accelerator Marketing',
    subtitle: 'Up to 5 Platforms',
    price: '₹50,500',
    billing: '/ month · Billed Quarterly',
    highlighted: true,
    features: [
      'Social Media Management (15 Posts + 5 Reels/mo)',
      'SEO Strategy & Keyword Research',
      'Google Ads & Social Media Ad Campaigns',
      'Monthly Analytics Report & Bi-Weekly Call',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Digital Marketing',
    name: 'Premium Marketing',
    subtitle: 'Up to 7 Platforms',
    price: '₹70,000',
    billing: '/ month · Billed Quarterly',
    features: [
      'Social Media Management (20 Posts + 7 Reels/mo)',
      'SEO Strategy & Keyword Research',
      'Google Ads & Social Media Ad Campaigns',
      'Monthly Analytics Report & Bi-Weekly Call',
    ],
    ctaLabel: 'Get Started',
  },
]

export const GENERAL_FAQS: GeneralFaq[] = [
  {
    question: 'How long does it take to launch a business website?',
    answer:
      'Static business websites typically launch within 1–2 weeks after content approval. Dynamic websites, custom software, and Android apps are scoped with clear milestone dates during the Plan stage.',
  },
  {
    question: 'Are domain and hosting included in the website packages?',
    answer:
      'Yes. Both Starter Boost (₹12,000) and Growth Accelerator (₹17,500) include 1 year of domain registration and hosting.',
  },
  {
    question: 'Can we combine a website with NFC Business Cards or Digital Marketing?',
    answer:
      'Yes. Many clients pair their website with NFC Google Review cards and local SEO/Google Ads so walk-in and online leads flow into one place.',
  },
  {
    question: 'Where is D EMPIRE LLP located and how can we reach your team?',
    answer:
      'Our registered office is in Hadapsar, Pune, Maharashtra. You can reach us via the enquiry form below, email info@dempirellp.in, or WhatsApp +91 92266 81570.',
  },
]
