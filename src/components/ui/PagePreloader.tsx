import { useEffect, useState } from 'react'

export function PagePreloader() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem('de-preloader-seen') === '1'
    return !reduced && !seen
  })

  useEffect(() => {
    if (!visible) return

    let frame = 0
    const start = performance.now()
    const duration = 850

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        frame = requestAnimationFrame(tick)
      } else {
        sessionStorage.setItem('de-preloader-seen', '1')
        setTimeout(() => setVisible(false), 180)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible])

  if (!visible) return null

  const padded = String(progress).padStart(3, '0')

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0E1F2F] p-6 sm:p-10 text-[#E2CAD8] transition-opacity duration-300"
      style={{ opacity: progress === 100 ? 0 : 1 }}
    >
      <div className="flex items-center justify-between font-mono text-xs tracking-widest uppercase text-[#87A7D0]">
        <span>D EMPIRE LLP</span>
        <span>PUNE · DIGITAL SYSTEMS</span>
      </div>

      <div className="flex items-baseline justify-center gap-2 select-none">
        <span
          className="font-[var(--font-display)] text-[22vw] sm:text-[14vw] font-bold leading-none tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: '1.5px rgba(226, 202, 216, 0.75)',
            backgroundImage: `linear-gradient(to top, #E2CAD8 ${progress}%, transparent ${progress}%)`,
            WebkitBackgroundClip: 'text',
          }}
        >
          {padded}
        </span>
        <span className="font-mono text-2xl sm:text-4xl text-[#C18DB4]">%</span>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#98878F]">
        <span>INITIALIZING EXPERIENCE</span>
        <span>{padded} / 100</span>
      </div>
    </div>
  )
}
