import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Badge, Card } from '@/components/ui'
import { PROCESS_STAGES } from '@/data/showcase'

gsap.registerPlugin(ScrollTrigger)

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-process-step]', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="max-w-2xl space-y-3">
          <Badge variant="mono">05 // WORKING PROCESS</Badge>
          <h2 className="text-[var(--text-4xl)] font-semibold">
            Six disciplined stages from discovery to ongoing support
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STAGES.map((stage) => (
            <li key={stage.step} data-process-step>
              <Card variant="technical" className="h-full flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                    <span className="font-mono-label text-xs text-[var(--accent-secondary)]">
                      STAGE [{stage.step}]
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {stage.artifact}
                    </span>
                  </div>
                  <h3 className="font-sans text-xl font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--text-secondary)]">
                    {stage.summary}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
