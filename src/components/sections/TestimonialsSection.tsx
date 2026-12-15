import { useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { VERIFIED_TESTIMONIALS } from '@/data/showcase'
import { cn } from '@/lib/cn'

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const total = VERIFIED_TESTIMONIALS.length
  const current = VERIFIED_TESTIMONIALS[index]

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <section id="testimonials" className="border-t border-[var(--border-subtle)] py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
          onKeyDown={handleKeyDown}
        >
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="mono">06 // CLIENT VOICES</Badge>
            <h2 className="text-[var(--text-4xl)] font-semibold">
              Verified feedback from businesses we serve
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Use the arrow keys or buttons to navigate verified client testimonials.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={prev} aria-label="Previous testimonial">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={next} aria-label="Next testimonial">
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="ml-3 flex items-center gap-1.5" role="tablist" aria-label="Select testimonial">
                {VERIFIED_TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show testimonial from ${item.name}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      'h-2 rounded-full transition-all cursor-pointer',
                      i === index ? 'w-6 bg-[var(--accent-primary)]' : 'w-2 bg-[var(--border-strong)]',
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" aria-live="polite">
            <Card variant="glass" className="p-8 space-y-6">
              <Quote className="h-8 w-8 text-[var(--accent-secondary)] opacity-70" />
              <blockquote className="font-editorial text-2xl sm:text-3xl leading-snug text-[var(--text-primary)]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <div className="border-t border-[var(--border-subtle)] pt-4">
                <p className="font-semibold text-[var(--text-primary)]">{current.name}</p>
                <p className="text-sm text-[var(--text-muted)]">{current.role}</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
