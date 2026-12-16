import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type CardVariant = 'bento' | 'glass' | 'elevated' | 'technical'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
}

const variantClasses: Record<CardVariant, string> = {
  bento: 'surface-bento rounded-2xl p-6 sm:p-7',
  glass: 'surface-glass rounded-2xl p-6 sm:p-7',
  elevated:
    'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-7 shadow-[var(--shadow-card)]',
  technical:
    'bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-xl p-6 font-mono text-sm',
}

export function Card({ className, variant = 'bento', ...props }: CardProps) {
  return <div className={cn(variantClasses[variant], className)} {...props} />
}
