import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { Badge, Button, Card } from '@/components/ui'
import { SERVICES } from '@/data/services'

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = SERVICES.find((s) => s.slug === slug)

  if (!service) {
    return (
      <div className="site-container pt-28 pb-20 space-y-6">
        <Badge variant="mono">404 // SERVICE NOT FOUND</Badge>
        <h1 className="text-[var(--text-4xl)] font-semibold">Service not found</h1>
        <p className="text-[var(--text-muted)]">
          The requested service page does not exist. Explore our verified services below.
        </p>
        <Link to="/">
          <Button variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <article className="pt-28 pb-24">
      <SeoHead
        title={`${service.title} in Pune | D EMPIRE LLP`}
        description={service.overview}
        path={`/services/${service.slug}`}
      />
      <div className="site-container space-y-12">
        {/* Hero */}
        <header className="max-w-3xl space-y-5">
          <Link
            to="/#services"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            All services
          </Link>
          <div>
            <Badge variant="mono">{service.category} // D EMPIRE LLP</Badge>
          </div>
          <h1 className="text-[var(--text-4xl)] font-semibold">{service.title}</h1>
          <p className="text-lg leading-relaxed text-[var(--text-secondary)]">{service.overview}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/#contact"
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    'de-pending-prefill',
                    JSON.stringify({
                      service: service.title,
                      description: `Enquiry regarding ${service.title}.`,
                    }),
                  )
                } catch {
                  // Ignore storage access errors
                }
              }}
            >
              <Button variant="primary" size="lg">
                Enquire about {service.title}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="https://wa.me/919226681570" target="_blank" rel="noreferrer">
              <Button variant="glass" size="lg">
                WhatsApp Consultation
              </Button>
            </a>
          </div>
        </header>

        {/* Benefits & Deliverables */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="bento" className="space-y-4">
            <span className="font-mono-label text-xs text-[var(--accent-secondary)]">
              KEY BENEFITS
            </span>
            <h2 className="text-2xl font-semibold">What this solves for your business</h2>
            <ul className="space-y-3 pt-1">
              {service.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card variant="glass" className="space-y-4">
            <span className="font-mono-label text-xs text-[var(--accent-secondary)]">
              DELIVERABLES
            </span>
            <h2 className="text-2xl font-semibold">What you receive</h2>
            <ul className="space-y-3 pt-1">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-[var(--accent-secondary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Working Methodology */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="font-mono-label text-xs text-[var(--accent-secondary)]">
              WORKING METHODOLOGY
            </span>
            <h2 className="text-2xl font-semibold">How we deliver {service.title}</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.methodology.map((step, index) => (
              <Card key={step} variant="technical" className="space-y-2">
                <span className="font-mono-label text-xs text-[var(--accent-secondary)]">
                  STEP 0{index + 1}
                </span>
                <p className="font-sans text-base font-medium text-[var(--text-primary)]">{step}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <Card key={faq.question} variant="elevated" className="space-y-2">
                <h3 className="text-base font-semibold">{faq.question}</h3>
                <p className="text-sm text-[var(--text-muted)]">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
