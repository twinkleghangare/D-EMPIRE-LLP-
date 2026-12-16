import { useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { PORTFOLIO_ITEMS, type PortfolioItem } from '@/data/showcase'
import { cn } from '@/lib/cn'

const CATEGORIES = ['All', 'Web', 'Mobile Apps', 'NFC & Software'] as const

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [selected, setSelected] = useState<PortfolioItem | null>(null)

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <section id="portfolio" className="border-t border-[var(--border-subtle)] py-16 lg:py-24">
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="mono">04 // SELECTED PROJECTS</Badge>
            <h2 className="text-[var(--text-4xl)] font-semibold">
              Solutions built for real operations
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer border',
                  activeCategory === category
                    ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                    : 'bg-white text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <Card key={item.id} variant="bento" className="flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <Badge variant="accent">{item.category}</Badge>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.summary}</p>
              </div>

              <div className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap gap-2">
                  {item.scope.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[var(--radius-sm)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--accent-primary)] cursor-pointer"
                >
                  View case summary
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelected(null)}
        >
          <Card
            variant="elevated"
            className="max-w-lg w-full space-y-4 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <Badge variant="accent">{selected.category}</Badge>
                <h3 id="portfolio-modal-title" className="text-2xl font-semibold pt-1">
                  {selected.title}
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{selected.summary}</p>
            <div className="rounded-[var(--radius-md)] bg-[var(--bg-subtle)] p-4 space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                Outcome
              </span>
              <p className="text-sm text-[var(--text-primary)]">{selected.outcome}</p>
            </div>
            <div className="pt-2 flex justify-end">
              <a href="#contact" onClick={() => setSelected(null)}>
                <Button variant="primary" size="sm">
                  Build something similar
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </Card>
        </div>
      )}
    </section>
  )
}
