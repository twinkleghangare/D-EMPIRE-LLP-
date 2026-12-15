const ITEMS = [
  'WEBSITE DEVELOPMENT',
  'ANDROID APPS',
  'NFC GOOGLE REVIEW CARDS',
  'CUSTOM BILLING SOFTWARE',
  'LOCAL SEO & GOOGLE ADS',
  'BULK SMS & VOICE',
  'AI PROJECT ASSISTANT',
]

export function VelocityMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 py-3.5"
    >
      <div className="flex w-max animate-[de-marquee_28s_linear_infinite] gap-8 whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)]"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C18DB4]" />
          </span>
        ))}
      </div>
    </div>
  )
}
