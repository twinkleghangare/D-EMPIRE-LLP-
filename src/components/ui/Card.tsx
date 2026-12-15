import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type CardVariant = 'bento' | 'glass' | 'elevated' | 'technical'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
}

const variantClasses: Record<CardVariant, string> = {
  bento: 'surface-bento rounded-[var(--radius-xl)] p-6',
  glass: 'surface-glass rounded-[var(--radius-xl)] p-6',
  elevated:
    'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-card)]',
  technical:
    'bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-[var(--radius-md)] p-5 font-mono text-sm',
}

export function Card({ className, variant = 'bento', ...props }: CardProps) {
  return <div className={cn(variantClasses[variant], className)} {...props} />
}
