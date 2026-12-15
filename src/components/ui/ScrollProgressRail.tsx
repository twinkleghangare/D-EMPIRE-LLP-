import { useEffect, useState } from 'react'

export function ScrollProgressRail() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0
      setPct(ratio)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const padded = String(pct).padStart(3, '0')

  return (
    <div
      aria-hidden="true"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass)] px-2 py-3 backdrop-blur-md shadow-[var(--shadow-glass)]"
    >
      <span
        className="font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)]"
        style={{ writingMode: 'vertical-rl' }}
      >
        DEPTH {padded} / 100
      </span>
      <div className="h-14 w-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
        <div
          className="w-full rounded-full bg-gradient-to-b from-[#87A7D0] to-[#C18DB4] transition-all duration-150"
          style={{ height: `${pct}%` }}
        />
      </div>
    </div>
  )
}
