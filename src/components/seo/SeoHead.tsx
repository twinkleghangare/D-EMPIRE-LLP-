import { useEffect } from 'react'

interface SeoHeadProps {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
}

const SITE_URL = 'https://dempirellp.in'

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'D EMPIRE LLP',
  url: SITE_URL,
  telephone: '+91-92266-81570',
  email: 'info@dempirellp.in',
  priceRange: '₹12,000 - ₹90,000',
  areaServed: ['Pune', 'Maharashtra', 'India'],
  hasMap: 'https://maps.google.com/?q=Office-1,+B6,+Kalepadal,+Hadapsar,+Pune+411028',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '21:00',
    },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office-1, B6, Kalepadal, Hadapsar',
    addressLocality: 'Pune',
    addressRegion: 'MH',
    postalCode: '411028',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/company/d-empire-llp/about/',
    'https://www.facebook.com/Shubham2221/',
    'https://www.youtube.com/@dempirellpltd2529',
    'https://www.instagram.com/p/Cu_0vQGLxxT/',
  ],
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function SeoHead({ title, description, path = '/', type = 'website' }: SeoHeadProps) {
  useEffect(() => {
    document.title = title
    const canonicalUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', canonicalUrl)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    let schemaEl = document.getElementById('de-local-business-schema')
    if (!schemaEl) {
      schemaEl = document.createElement('script')
      schemaEl.id = 'de-local-business-schema'
      schemaEl.setAttribute('type', 'application/ld+json')
      schemaEl.textContent = JSON.stringify(LOCAL_BUSINESS_SCHEMA)
      document.head.appendChild(schemaEl)
    }
  }, [title, description, path, type])

  return null
}
