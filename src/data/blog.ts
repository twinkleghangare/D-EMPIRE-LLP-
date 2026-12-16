export interface BlogPost {
  slug: string
  title: string
  category: 'Web & UX' | 'NFC & Local Growth' | 'Custom Software'
  readTime: string
  publishedAt: string
  excerpt: string
  body: string[]
  relatedServiceSlug: string
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatBlogDate(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  const monthIdx = Number(parts[1]) - 1
  const day = Number(parts[2])
  const month = MONTHS[monthIdx]
  if (!month || !day) return isoDate
  return `${day} ${month} ${parts[0]}`
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'mobile-first-websites-lead-conversion',
    title: 'Why Mobile-First Enquiry Forms Matter More Than Flashy Animations',
    category: 'Web & UX',
    readTime: '4 min read',
    publishedAt: '2026-12-01',
    excerpt:
      'Most local business enquiries in India happen on mobile browsers. Here is how clean inputs and fast loading turn visitors into real calls.',
    body: [
      'A large share of local service searches happen on Android and iOS phones. When a visitor taps an enquiry field, the page should stay steady and responsive.',
      'Websites with heavy blocking scripts or sluggish bundles often stall at that exact moment—causing genuine buyers to leave.',
      'At D EMPIRE LLP, we pair clean responsive typography with lightweight native inputs, clear validation, and direct WhatsApp handoff so every mobile visitor can reach your team easily.',
    ],
    relatedServiceSlug: 'website-development',
  },
  {
    slug: 'nfc-google-review-cards-local-businesses',
    title: 'How Smart NFC Business & Google Review Cards Help Pune Businesses Stand Out',
    category: 'NFC & Local Growth',
    readTime: '3 min read',
    publishedAt: '2026-11-18',
    excerpt:
      'Turn walk-in customers into verified Google reviews and instant contact saves with a single phone tap.',
    body: [
      'Asking happy walk-in customers to manually search your business name on Google Maps rarely works. Most people forget as soon as they step out.',
      'With an NFC Google Review Card, customers tap their phone once and land directly on your review screen—with a printed QR code fallback for older devices.',
      'Smart NFC Business Cards also let you update your phone number, website, or payment links anytime without reprinting paper cards.',
    ],
    relatedServiceSlug: 'nfc-business-cards',
  },
  {
    slug: 'custom-billing-software-vs-spreadsheets',
    title: 'Moving from Manual Registers & Spreadsheets to Custom Billing Software',
    category: 'Custom Software',
    readTime: '4 min read',
    publishedAt: '2026-11-04',
    excerpt:
      'When daily invoicing, stock, or member tracking outgrows spreadsheets, tailored software saves hours every week.',
    body: [
      'Spreadsheets work well in the first few months of a business, but duplicate entries, accidental formula edits, and missing payment follow-ups quickly create daily friction.',
      'Custom billing and management software—whether for retail invoicing, gym memberships, or office visitor entry—adapts to your exact workflow instead of forcing your staff to learn bloated tools.',
      'Our Pune engineering team scopes lightweight, role-based systems with clean daily reports and exportable records.',
    ],
    relatedServiceSlug: 'billing-custom-software',
  },
]
