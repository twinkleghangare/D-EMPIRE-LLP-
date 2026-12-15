import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { GENERAL_FAQS } from '@/data/showcase'
import { cn } from '@/lib/cn'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="border-t border-[var(--border-subtle)] py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="mono">08 // FAQ</Badge>
            <h2 className="text-[var(--text-4xl)] font-semibold">
              Common questions before you start
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Have a custom requirement? Book a direct consultation with our Pune team.
            </p>
            <div className="pt-2">
              <a href="#contact">
                <Button variant="primary">
                  Book a consultation
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {GENERAL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <Card key={item.question} variant="elevated" className="p-0 overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-subtle)]/50 transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.answer}
                    </div>
                  )}
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
