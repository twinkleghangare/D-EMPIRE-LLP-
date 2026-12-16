import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { cn } from '@/lib/cn'

interface ClipMaskRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  immediate?: boolean
  direction?: 'up' | 'left'
}

/**
 * Crisp clip-path + scale mask reveal for hero visual frames and portfolio showcases.
 * Respects prefers-reduced-motion cleanly and triggers once on viewport entry.
 */
export function ClipMaskReveal({
  children,
  className,
  delay = 0,
  immediate = false,
  direction = 'up',
}: ClipMaskRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  const hiddenClip =
    direction === 'left'
      ? 'inset(0% 100% 0% 0% round 12px)'
      : 'inset(10% 0% 0% 0% round 12px)'

  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      initial={{ clipPath: hiddenClip, opacity: 0, scale: 1.03 }}
      {...(immediate
        ? { animate: { clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1, scale: 1 } }
        : {
            whileInView: { clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1, scale: 1 },
            viewport: { once: true, amount: 'some' },
          })}
      transition={{ duration: 0.56, delay, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  )
}
