import { useState } from 'react'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { BLOG_POSTS, formatBlogDate } from '@/data/blog'
import { cn } from '@/lib/cn'

const CATEGORIES = ['All', 'Web & UX', 'NFC & Local Growth', 'Custom Software'] as const

/**
 * Inline Homepage Blog & Insights Showcase (#blog)
 * Renders verified guides directly on scroll with snappy shared-layout filter tabs
 * and clean links to full articles (/blog/:slug) and the archive (/blog).
 */
export function BlogPreviewSection() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const posts =
    category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category)

  return (
    <section
      id="blog"
      className="relative z-10 overflow-x-clip bg-transparent py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container space-y-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              INSIGHTS
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Practical guides', 'for digital growth.']} />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((c) => {
              const active = category === c
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    'relative z-10 h-9 rounded-[8px] px-3 text-xs font-semibold border transition-colors cursor-pointer',
                    active
                      ? 'border-transparent text-[#F8FAFC]'
                      : 'border-white/12 bg-[#17142B] text-[#CBD5E1] hover:border-[#8B5CF6]/50',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="home-blog-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-[8px] bg-[#7C3AED]"
                    />
                  )}
                  {c}
                </button>
              )
            })}
            <Link
              to="/blog"
              className="inline-flex h-9 items-center gap-1 rounded-[8px] border border-[#8B5CF6]/45 bg-[#1C1933] px-3 text-xs font-semibold text-[#A78BFA] hover:bg-[#17142B] transition-colors"
            >
              All Articles
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="arch-frame rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors hover:border-[#8B5CF6]/50"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#8B5CF6]/30 bg-[#17142B] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-[#A78BFA]">
                    <BookOpen className="h-3 w-3" />
                    {post.category}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold leading-snug text-[#F8FAFC]">{post.title}</h3>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">{post.excerpt}</p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-[#94A3B8]">
                  {formatBlogDate(post.publishedAt)}
                </span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F8FAFC] hover:text-[#A78BFA] transition-colors"
                >
                  Read guide
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
