import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { cn } from '@/lib/cn'

interface SplitTextMaskProps {
  lines: string[]
  className?: string
  lineClassName?: string
  immediate?: boolean
  stagger?: number
  /** 'lines' reveals each line as one mask; 'words' staggers word-by-word within each masked line. */
  mode?: 'lines' | 'words'
  delay?: number
}

/**
 * Adapted from Motion's Split Text Mask Reveal (motion.dev/examples/vue-split-text-mask).
 * Observes the unclipped outer container via useInView(amount: 'some') so masked children
 * at y: '100%' always reveal reliably, with pb-[0.1em] slack so descenders never clip.
 */
export function SplitTextMask({
  lines,
  className,
  lineClassName,
  immediate = false,
  stagger,
  mode = 'lines',
  delay = 0,
}: SplitTextMaskProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const prefersReduced = useReducedMotion()
  const inView = useInView(containerRef, { once: true, amount: 'some' })
  const isVisible = immediate || inView

  if (prefersReduced) {
    return (
      <span className={cn('inline-block', className)}>
        {lines.map((line, idx) => (
          <span key={`${line}-${idx}`} className={cn('block', lineClassName)}>
            {line}
          </span>
        ))}
      </span>
    )
  }

  if (mode === 'words') {
    const wordStep = stagger ?? 0.042
    const tokenized = lines.map((line) => line.trim().split(/\s+/))
    const lineOffsets = tokenized.reduce<number[]>((acc, _words, idx) => {
      acc.push(idx === 0 ? 0 : acc[idx - 1] + tokenized[idx - 1].length)
      return acc
    }, [])

    return (
      <span ref={containerRef} className={cn('inline-block', className)}>
        {tokenized.map((words, lineIdx) => (
          <span
            key={`${lines[lineIdx]}-${lineIdx}`}
            className={cn('block overflow-hidden pb-[0.1em] -mb-[0.1em]', lineClassName)}
          >
            {words.map((word, wIdx) => {
              const currentIdx = lineOffsets[lineIdx] + wIdx
              return (
                <span
                  key={`${word}-${wIdx}`}
                  className="inline-block overflow-hidden align-top pb-[0.1em] -mb-[0.1em] mr-[0.26em] last:mr-0"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={isVisible ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                    transition={{
                      duration: 0.52,
                      delay: delay + currentIdx * wordStep,
                      ease: MOTION_EASE,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              )
            })}
          </span>
        ))}
      </span>
    )
  }

  const lineStep = stagger ?? 0.08
  return (
    <span ref={containerRef} className={cn('inline-block', className)}>
      {lines.map((line, idx) => (
        <span key={`${line}-${idx}`} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span
            className={cn('block will-change-transform', lineClassName)}
            initial={{ y: '100%', opacity: 0 }}
            animate={isVisible ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.5,
              delay: delay + idx * lineStep,
              ease: MOTION_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
