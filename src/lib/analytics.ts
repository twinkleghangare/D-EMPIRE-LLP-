declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-S6638P52KK'

export function initAnalytics(): void {
  if (typeof window === 'undefined' || !GA_ID || document.getElementById('de-ga-script')) {
    return
  }
  const script = document.createElement('script')
  script.id = 'de-ga-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

export function trackEvent(
  eventName:
    | 'form_submit'
    | 'whatsapp_click'
    | 'ai_scope_generated'
    | 'pricing_tab_change'
    | 'contact_form_submit'
    | 'chatbot_lead_submit'
    | 'whatsapp_cta_click'
    | 'service_view'
    | 'hero_ai_scope',
  params?: Record<string, string>,
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', eventName, params)
}
