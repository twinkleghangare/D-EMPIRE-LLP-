export interface PortfolioItem {
  id: string
  title: string
  clientTag: string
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
    clientTag: 'Civic & Ward Operations',
    category: 'Mobile Apps',
    summary:
      'Android application designed for civic issue reporting, resident communication, and local ward service tracking.',
    scope: ['Android UI/UX', 'Issue Tracking', 'Admin Dashboard'],
    outcome: 'Digital citizen-to-ward issue reporting with live status updates.',
  },
  {
    id: 'office-entry-app',
    title: 'Office Entry & Visitor System',
    clientTag: 'Office & Society Front Desks',
    category: 'Mobile Apps',
    summary:
      'Visitor check-in and staff entry logging system built to replace paper gate registers.',
    scope: ['Mobile App', 'Entry Logs', 'Role Permissions'],
    outcome: 'Searchable daily visitor and staff logs replacing paper registers.',
  },
  {
    id: 'nfc-review-cards',
    title: 'Smart NFC & Google Review Cards',
    clientTag: 'Client: Hotel Shauryawada, Pune',
    category: 'NFC & Software',
    summary:
      'Tap-enabled business cards and Google Review cards paired with updatable digital profiles.',
    scope: ['NFC Encoding', 'Digital Profile', 'QR Fallback'],
    outcome: 'One-tap Google Review links & digital profiles used by Hotel Shauryawada.',
  },
  {
    id: 'business-websites',
    title: 'Corporate & Hospitality Websites',
    clientTag: 'Clients: Code Spider & Hospitality Brands',
    category: 'Web',
    summary:
      'Responsive static and dynamic business websites built for Pune service and hospitality brands.',
    scope: ['Responsive Web', 'On-Page SEO', 'WhatsApp Lead Flow'],
    outcome: 'Fast mobile storefronts with direct WhatsApp lead handoff for Code Spider & local hotels.',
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
    subtitle: 'Static Business Website',
    price: '₹12,000',
    billing: 'one-time build · GST extra',
    features: [
      '5 Pages Static Website',
      '1st Yr Domain & Hosting Included',
      'Smooth Mobile Layout & Enquiry Form',
      'WhatsApp & Social Integration',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Websites',
    name: 'Growth Accelerator',
    subtitle: 'Dynamic Admin Website',
    price: '₹17,500',
    billing: 'one-time build · GST extra',
    highlighted: true,
    features: [
      '5 Pages Dynamic Website + Admin Panel',
      '1st Yr Domain & Hosting Included',
      'Mobile-First View & Lead Notifications',
      'Social Media & WhatsApp Routing',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Websites',
    name: 'Market Leader',
    subtitle: 'E-commerce Storefront',
    price: '₹50,000',
    billing: 'one-time build · GST extra',
    features: [
      '20 Pages E-commerce Website + Admin',
      '1st Yr Domain & Hosting Included',
      'Product Catalog & Order Workflows',
      'AI Assistant & Social Integration',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Android Apps',
    name: 'Starter Android App',
    subtitle: 'Small Business App',
    price: '₹30,000',
    billing: 'one-time build · GST extra',
    features: [
      'Up to 7 App Screens',
      'Clean Mobile UI & Notification Alerts',
      'Real Android Device Verification',
      'Optional Annual Maintenance',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Android Apps',
    name: 'Medium App',
    subtitle: 'Dynamic Android App',
    price: '₹50,500',
    billing: 'one-time build · GST extra',
    highlighted: true,
    features: [
      'Up to 15 Dynamic Screens + Admin Panel',
      'Role-Based Access & Live Data Sync',
      'Play Store Release Assistance',
      'Optional Annual Maintenance',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Android Apps',
    name: 'Market Leader App',
    subtitle: 'Enterprise / E-commerce App',
    price: '₹90,000',
    billing: 'one-time build · GST extra',
    features: [
      'Up to 20 Custom Screens & Workflows',
      'Full Admin Dashboard & Reporting',
      'Play Store Deployment & Onboarding',
      'Dedicated Post-Launch SLA Options',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Digital Marketing',
    name: 'Starter Marketing',
    subtitle: 'Up to 3 Platforms',
    price: '₹30,000',
    billing: '/ month · billed quarterly · GST extra',
    features: [
      '8 Social Posts + 5 Reels / month',
      'Local SEO & Keyword Strategy',
      'Google Ads & Meta Campaigns',
      'Monthly Report & Bi-Weekly Review',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Digital Marketing',
    name: 'Accelerator Marketing',
    subtitle: 'Up to 5 Platforms',
    price: '₹50,500',
    billing: '/ month · billed quarterly · GST extra',
    highlighted: true,
    features: [
      '15 Social Posts + 5 Reels / month',
      'Local & Competitive SEO Strategy',
      'Google Ads & Social Media Ad Funnels',
      'Monthly Report & Bi-Weekly Review',
    ],
    ctaLabel: 'Get Started',
  },
  {
    category: 'Digital Marketing',
    name: 'Premium Marketing',
    subtitle: 'Up to 7 Platforms',
    price: '₹70,000',
    billing: '/ month · billed quarterly · GST extra',
    features: [
      '20 Social Posts + 7 Reels / month',
      'Full-Funnel SEO & Paid Ads Management',
      'Landing Page & Campaign Optimization',
      'Monthly Report & Bi-Weekly Review',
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
      'Yes. Starter Boost (₹12,000), Growth Accelerator (₹17,500), and Market Leader (₹50,000) are one-time build fees that include 1st year domain registration and hosting.',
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
