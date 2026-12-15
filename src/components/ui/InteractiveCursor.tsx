import { useEffect, useState } from 'react'

function isPointerFineAndMotionAllowed(): boolean {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function InteractiveCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)
  const [enabled] = useState(isPointerFineAndMotionAllowed)

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button, [role="link"]',
      )
      if (target) {
        setActive(true)
        setLabel(target.dataset.cursor || '')
      } else {
        setActive(false)
        setLabel('')
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {/* Subtle twilight ambient pointer glow illuminating the background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          backgroundImage: `
            radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(193,141,180,0.14), rgba(135,167,208,0.07) 45%, transparent 72%),
            linear-gradient(to right, rgba(226,202,216,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(226,202,216,0.08) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
          maskImage: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, black 0%, transparent 100%)`,
        }}
      />

      {/* Precision trailing cursor ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${active ? 1.35 : 1})`,
        }}
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            label
              ? 'h-8 px-3 border-[#C18DB4]/70 bg-[#0E1B48]/85 text-[#E2CAD8] backdrop-blur-md'
              : active
                ? 'h-8 w-8 border-[#87A7D0]/80 bg-[#87A7D0]/10'
                : 'h-5 w-5 border-[#87A7D0]/45'
          }`}
        >
          {label && <span className="font-mono text-[10px] tracking-wider uppercase">{label}</span>}
        </div>
      </div>
    </>
  )
}
