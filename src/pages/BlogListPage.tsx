import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { SeoHead } from '@/components/seo/SeoHead'
import { Badge } from '@/components/ui'
import { BLOG_POSTS } from '@/data/blog'
import { cn } from '@/lib/cn'

const CATEGORIES = ['All', 'Web & UX', 'NFC & Local Growth', 'Custom Software'] as const

export function BlogListPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const posts =
    category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category)

  return (
    <div className="pt-28 pb-24">
      <SeoHead
        title="Insights & Guides | D EMPIRE LLP Pune"
        description="Practical guides on mobile-first websites, NFC Google Review cards, custom billing software, and digital growth for Indian businesses."
        path="/blog"
      />
      <div className="site-container space-y-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="mono">INSIGHTS // D EMPIRE LLP</Badge>
            <h1 className="text-[var(--text-4xl)] font-semibold">
              <SplitTextMask immediate lines={['Practical guides for', 'digital growth']} />
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={cn(
                  'relative z-10 rounded-full px-3.5 py-1.5 text-xs font-medium border cursor-pointer transition-colors',
                  category === c
                    ? 'text-[var(--text-on-accent)] border-transparent'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                )}
              >
                {category === c && (
                  <motion.span
                    layoutId="blog-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-primary)]"
                  />
                )}
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="arch-frame rounded-xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <Badge variant="mono">{post.category}</Badge>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-xl font-semibold leading-snug">{post.title}</h2>
                <p className="text-sm text-[var(--text-secondary)]">{post.excerpt}</p>
              </div>
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:underline"
              >
                Read article
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
