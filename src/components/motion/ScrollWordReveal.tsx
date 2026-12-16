import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { cn } from '@/lib/cn'

interface ScrollWordRevealProps {
  text: string
  className?: string
}

function Word({
  word,
  progress,
  range,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  )
}

/**
 * Adapted from Motion's Scroll Word Reveal (motion.dev/examples/react-text-scroll-word-reveal)
 * Animates word opacity smoothly using GPU-composited scroll progress and respects reduced motion.
 */
export function ScrollWordReveal({ text, className }: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const prefersReduced = useReducedMotion()
  const words = text.trim().split(/\s+/)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.45'],
  })

  if (prefersReduced) {
    return <p className={className}>{text}</p>
  }

  return (
    <p ref={containerRef} className={cn('flex flex-wrap', className)}>
      {words.map((word, i) => {
        const start = i / Math.max(words.length, 1)
        const end = Math.min(1, start + 1 / Math.max(words.length, 1))
        return <Word key={`${word}-${i}`} word={word} progress={scrollYProgress} range={[start, end]} />
      })}
    </p>
  )
}
