import { ArrowUpRight, Camera } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card } from '@/components/ui'

const INSTAGRAM_URL =
  import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/p/Cu_0vQGLxxT/'

const SHOWCASE_HIGHLIGHTS = [
  {
    tag: 'NFC CARDS',
    title: 'Tap-to-Share Google Review Cards',
    desc: 'Live demos and custom card layouts for Pune hospitality & retail teams.',
    to: '/services/nfc-business-cards',
  },
  {
    tag: 'WEB & APPS',
    title: 'Mobile-First Business Launches',
    desc: 'Behind-the-scenes UI builds, WardCare & Office Entry app walkthroughs.',
    to: '/services/website-development',
  },
  {
    tag: 'GROWTH',
    title: 'Local SEO & Campaign Tips',
    desc: 'Short reels and practical checklists for small and mid-sized businesses.',
    to: '/blog',
  },
]

export function InstagramSection() {
  return (
    <section className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--container-max)] px-6 space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="mono">SOCIAL // INSTAGRAM &amp; UPDATES</Badge>
            <h2 className="text-[var(--text-4xl)] font-semibold">
              Follow our builds, NFC demos &amp; insights
            </h2>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            <Button variant="glass">
              <Camera className="h-4 w-4" />
              Visit Instagram
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SHOWCASE_HIGHLIGHTS.map((item) => (
            <Card key={item.title} variant="bento" className="flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <Badge variant="mono">{item.tag}</Badge>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
              </div>
              <Link
                to={item.to}
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
              >
                Explore <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
