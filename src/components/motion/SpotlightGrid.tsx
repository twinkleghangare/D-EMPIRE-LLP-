import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Interactive Architectural Spotlight Grid
 * Fixed viewport backdrop featuring a crisp 44px architectural grid that illuminates
 * softly in Muted Gold + Royal Navy under cursor movement AND page scrolling.
 * Updates CSS custom properties directly via rAF (zero React re-renders, 60fps smooth).
 */
export function SpotlightGrid() {
  const prefersReduced = useReducedMotion()
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = layerRef.current
    if (!el || prefersReduced) return

    let targetX = Math.round(window.innerWidth * 0.58)
    let targetY = Math.round(window.innerHeight * 0.34)
    let hasPointer = false
    let rafId = 0

    const commit = () => {
      rafId = 0
      el.style.setProperty('--spot-x', `${targetX}px`)
      el.style.setProperty('--spot-y', `${targetY}px`)
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      el.style.setProperty('--scroll-glow-y', `${Math.round(18 + ratio * 64)}%`)
    }

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(commit)
    }

    const onPointerMove = (e: PointerEvent) => {
      hasPointer = true
      targetX = e.clientX
      targetY = e.clientY
      schedule()
    }

    const onScroll = () => {
      if (!hasPointer) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
        targetX = Math.round(window.innerWidth * (0.42 + Math.sin(ratio * Math.PI * 2) * 0.16))
        targetY = Math.round(window.innerHeight * (0.28 + Math.cos(ratio * Math.PI) * 0.18))
      }
      schedule()
    }

    commit()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReduced])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={
        {
          '--spot-x': '58vw',
          '--spot-y': '34vh',
          '--scroll-glow-y': '24%',
        } as React.CSSProperties
      }
    >
      {/* Base faint architectural 44px grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Ambient violet radial wash anchored gently to scroll depth */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(560px circle at 50% var(--scroll-glow-y), rgba(124, 58, 237, 0.15), transparent 70%)',
        }}
      />

      {/* Cursor & Scroll Illuminated Electric Violet Architectural Grid */}
      {!prefersReduced && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: [
                'linear-gradient(to right, rgba(167, 139, 250, 0.44) 1px, transparent 1px)',
                'linear-gradient(to bottom, rgba(167, 139, 250, 0.44) 1px, transparent 1px)',
                'radial-gradient(circle at 0 0, rgba(139, 92, 246, 0.55) 1.2px, transparent 1.4px)',
              ].join(', '),
              backgroundSize: '44px 44px',
              WebkitMaskImage:
                'radial-gradient(320px circle at var(--spot-x) var(--spot-y), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.38) 46%, transparent 76%)',
              maskImage:
                'radial-gradient(320px circle at var(--spot-x) var(--spot-y), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.38) 46%, transparent 76%)',
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(280px circle at var(--spot-x) var(--spot-y), rgba(139, 92, 246, 0.16), rgba(124, 58, 237, 0.05) 48%, transparent 75%)',
            }}
          />
        </>
      )}
    </div>
  )
}
