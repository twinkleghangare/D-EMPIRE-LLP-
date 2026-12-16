import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { cn } from '@/lib/cn'

interface AnimatedCounterProps {
  from?: number
  to: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/**
 * Viewport-triggered count-up number using Motion's imperative animate().
 * Fires strictly once per mount (once: true), enforces tabular-nums to prevent layout jitter,
 * and falls back immediately when prefers-reduced-motion is enabled.
 */
export function AnimatedCounter({
  from = 0,
  to,
  prefix = '',
  suffix = '',
  duration = 0.85,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const prefersReduced = useReducedMotion()
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (prefersReduced || !inView) return

    const controls = animate(from, to, {
      duration,
      ease: MOTION_EASE,
      onUpdate: (latest) => setValue(Math.round(latest)),
    })

    return () => controls.stop()
  }, [inView, from, to, duration, prefersReduced])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {prefersReduced ? to : value}
      {suffix}
    </span>
  )
}
