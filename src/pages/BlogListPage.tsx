import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { Badge, Card } from '@/components/ui'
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
      <div className="mx-auto max-w-[var(--container-max)] px-6 space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="mono">INSIGHTS // D EMPIRE LLP</Badge>
            <h1 className="text-[var(--text-4xl)] font-semibold">
              Practical guides for digital growth
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium border cursor-pointer transition-colors',
                  category === c
                    ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} variant="bento" className="flex flex-col justify-between gap-6">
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
              >
                Read article
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
