export type ServiceIconKey =
  | 'globe'
  | 'smartphone'
  | 'trending-up'
  | 'message-square'
  | 'graduation-cap'
  | 'credit-card'
  | 'receipt'

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceItem {
  slug: string
  title: string
  shortDesc: string
  benefit: string
  category: string
  icon: ServiceIconKey
  bentoClass: string
  overview: string
  benefits: string[]
  deliverables: string[]
  methodology: string[]
  faqs: ServiceFaq[]
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    shortDesc: 'Fast, mobile-first business websites, dynamic portals, and e-commerce storefronts.',
    benefit: 'Built to convert visitors into direct enquiries across mobile and desktop.',
    category: 'Web',
    icon: 'globe',
    bentoClass: 'md:col-span-4',
    overview:
      'We design and engineer responsive business websites, single-page landing systems, and full e-commerce platforms tailored for Indian and global businesses.',
    benefits: [
      'Mobile-first layouts tested on real Android and iOS viewports',
      'Clean semantic HTML and fast load times for search visibility',
      'Reliable enquiry forms and direct WhatsApp lead handoff',
    ],
    deliverables: [
      'Custom responsive UI & Swiss grid layout',
      'On-page SEO metadata, sitemap, and Open Graph setup',
      'Working enquiry form & WhatsApp CTA integration',
      'Deployment & SSL verification',
    ],
    methodology: ['Business & audience discovery', 'Wireframe & UI design', 'Responsive build & QA', 'Launch & support'],
    faqs: [
      {
        question: 'Do you build both single-page and multi-page dynamic websites?',
        answer: 'Yes. We scope single-page sites, multi-page corporate websites, and e-commerce storefronts based on your business goals.',
      },
      {
        question: 'Will my website work smoothly with mobile keyboards on enquiry forms?',
        answer: 'Yes. Every form is built with clean native inputs and tested on mobile browsers without restrictive viewport-blocking scripts.',
      },
    ],
  },
  {
    slug: 'android-app-development',
    title: 'Android App Development',
    shortDesc: 'Custom customer-facing and internal team Android apps built for daily operations.',
    benefit: 'Streamlines field workflows, customer engagement, and service tracking.',
    category: 'Mobile',
    icon: 'smartphone',
    bentoClass: 'md:col-span-2',
    overview:
      'From customer service apps to specialized operational tools like WardCare Nagarsevak App and Office Entry App, we build practical Android applications.',
    benefits: [
      'Intuitive interfaces designed for everyday users and staff',
      'Structured backend APIs for real-time data sync',
      'Play Store readiness and post-launch maintenance',
    ],
    deliverables: [
      'Android APK / Play Store release build',
      'Admin or staff management panel integration',
      'Role-based access and notification support',
    ],
    methodology: ['Workflow mapping', 'App UI prototyping', 'Android engineering & API integration', 'Device testing & rollout'],
    faqs: [
      {
        question: 'Can you build custom apps for internal staff or civic workflows?',
        answer: 'Yes. We develop tailored apps for attendance/office entry, local governance, and customer service workflows.',
      },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDesc: 'SEO, Google Ads, and social media campaigns structured for measurable local reach.',
    benefit: 'Brings qualified search and social traffic directly to your enquiry channels.',
    category: 'Growth',
    icon: 'trending-up',
    bentoClass: 'md:col-span-2',
    overview:
      'We align technical SEO, Google Ads, and social media marketing with your website and landing pages so campaigns turn into trackable leads.',
    benefits: [
      'Local SEO targeting Pune and regional service markets',
      'Conversion-aligned ad landing pages',
      'Clear analytics event tracking with GA4',
    ],
    deliverables: [
      'Keyword & local search optimization',
      'Google Ads & social campaign setup',
      'Monthly performance & enquiry summary',
    ],
    methodology: ['Market & keyword audit', 'Landing page alignment', 'Campaign launch', 'Tracking & optimization'],
    faqs: [
      {
        question: 'Do you handle both SEO and paid Google Ads?',
        answer: 'Yes. We combine organic SEO foundations with targeted Google Ads and social media campaigns.',
      },
    ],
  },
  {
    slug: 'sms-services',
    title: 'SMS & Voice Call Services',
    shortDesc: 'Transactional alerts, promotional SMS, and automated voice call outreach.',
    benefit: 'Delivers time-sensitive updates directly to customer phones without app friction.',
    category: 'Messaging',
    icon: 'message-square',
    bentoClass: 'md:col-span-2',
    overview:
      'Reach customers instantly with bulk promotional SMS, transactional notifications, and automated voice call campaigns.',
    benefits: [
      'High-reach communication for local and regional audiences',
      'Works on every mobile phone without internet dependency',
      'Suitable for offers, reminders, and announcements',
    ],
    deliverables: [
      'Sender setup & DLT guidance',
      'Campaign scheduling & message templates',
      'Delivery reporting',
    ],
    methodology: ['Audience & message planning', 'Template compliance', 'Scheduled dispatch', 'Delivery review'],
    faqs: [
      {
        question: 'Can SMS be used for both alerts and promotions?',
        answer: 'Yes. We support transactional notifications as well as promotional and voice call outreach.',
      },
    ],
  },
  {
    slug: 'it-training',
    title: 'IT Training',
    shortDesc: 'Hands-on practical training for students, freshers, and business teams.',
    benefit: 'Builds real-world software, web, and digital tool proficiency.',
    category: 'Training',
    icon: 'graduation-cap',
    bentoClass: 'md:col-span-2',
    overview:
      'Structured, practical IT training sessions designed to help students and teams apply modern web, software, and digital workflows.',
    benefits: [
      'Project-oriented hands-on learning',
      'Guided by active industry practitioners',
      'Adaptable for individual learners or team upskilling',
    ],
    deliverables: [
      'Structured curriculum & practical exercises',
      'Live guided coding and tool walkthroughs',
      'Completion guidance',
    ],
    methodology: ['Skill assessment', 'Hands-on modules', 'Mini-project practice', 'Review & feedback'],
    faqs: [
      {
        question: 'Who is the IT Training program meant for?',
        answer: 'It is designed for students, career starters, and business staff looking for practical digital and development skills.',
      },
    ],
  },
  {
    slug: 'nfc-business-cards',
    title: 'NFC Business Cards',
    shortDesc: 'Smart tap-to-share business cards, Google Review cards, and payment link cards.',
    benefit: 'Shares your digital profile, location, and review link in a single tap.',
    category: 'Hardware',
    icon: 'credit-card',
    bentoClass: 'md:col-span-3',
    overview:
      'Modernize networking and walk-in customer reviews with custom-branded NFC smart business cards and Google Review NFC cards.',
    benefits: [
      'Instant contact & link sharing with no app required',
      'Dedicated Google Review cards to grow verified reviews',
      'Custom digital profile updatable anytime',
    ],
    deliverables: [
      'Custom-printed NFC smart card',
      'Hosted digital profile or review link setup',
      'QR fallback for older devices',
    ],
    methodology: ['Brand & card layout', 'Digital profile setup', 'NFC encoding & testing', 'Dispatch'],
    faqs: [
      {
        question: 'Do customers need an app to scan an NFC card?',
        answer: 'No. Modern Android and iPhone devices read NFC cards natively with a tap, and a QR code is included as fallback.',
      },
    ],
  },
  {
    slug: 'billing-custom-software',
    title: 'Billing & Custom Software',
    shortDesc: 'Billing, inventory, fitness/gym management, and bespoke business software.',
    benefit: 'Replaces manual spreadsheets with software shaped around your exact workflow.',
    category: 'Software',
    icon: 'receipt',
    bentoClass: 'md:col-span-3',
    overview:
      'We build custom billing software and domain-specific management tools (including fitness management and office entry systems) that fit how your team works.',
    benefits: [
      'Eliminates repetitive manual billing and register work',
      'Clean reporting for daily operations',
      'Tailored permissions and exportable records',
    ],
    deliverables: [
      'Custom web or desktop-accessible software',
      'Invoice/billing & customer record modules',
      'Staff onboarding & ongoing support',
    ],
    methodology: ['Operations audit', 'Data model & UI design', 'Iterative build', 'Rollout & support'],
    faqs: [
      {
        question: 'Can the billing software be customized for our specific industry?',
        answer: 'Yes. We adapt fields, tax/invoice formats, and management modules to match your business workflow.',
      },
    ],
  },
]

export const SERVICES_NAV = SERVICES.map(({ slug, title, shortDesc, category }) => ({
  slug,
  title,
  shortDesc,
  category,
}))
