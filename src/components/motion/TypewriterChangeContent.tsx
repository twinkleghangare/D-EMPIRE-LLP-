import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'

interface TypewriterChangeContentProps {
  phrases: string[]
  className?: string
  typingSpeed?: number
  deletingSpeed?: number
  pauseMs?: number
}

/**
 * Adapted from Motion's Typewriter Change Content (motion.dev/examples/js-typewriter-change-content)
 * for React. Cycles smoothly through verified capability labels and respects prefers-reduced-motion.
 */
export function TypewriterChangeContent({
  phrases,
  className,
  typingSpeed = 42,
  deletingSpeed = 24,
  pauseMs = 2200,
}: TypewriterChangeContentProps) {
  const prefersReduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(phrases[0] ?? '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (prefersReduced || phrases.length <= 1) return

    const current = phrases[index] ?? ''
    let timer = 0

    if (!deleting && text === current) {
      timer = window.setTimeout(() => setDeleting(true), pauseMs)
    } else if (deleting && text.length === 0) {
      timer = window.setTimeout(() => {
        setDeleting(false)
        setIndex((prev) => (prev + 1) % phrases.length)
      }, 220)
    } else if (deleting) {
      timer = window.setTimeout(() => {
        setText(current.slice(0, text.length - 1))
      }, deletingSpeed)
    } else {
      timer = window.setTimeout(() => {
        setText(current.slice(0, text.length + 1))
      }, typingSpeed)
    }

    return () => window.clearTimeout(timer)
  }, [text, deleting, index, phrases, typingSpeed, deletingSpeed, pauseMs, prefersReduced])

  return (
    <span className={cn('inline-flex items-center min-h-[1.3em]', className)}>
      <span>{prefersReduced ? (phrases[0] ?? '') : text}</span>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1em] w-[2px] bg-[#B58E44] animate-pulse"
        />
      )}
    </span>
  )
}
