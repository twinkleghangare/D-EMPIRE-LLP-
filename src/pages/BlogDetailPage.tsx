import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { Badge, Button, Card } from '@/components/ui'
import { BLOG_POSTS, formatBlogDate } from '@/data/blog'

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="site-container pt-28 pb-20 space-y-5">
        <h1 className="text-3xl font-semibold">Article not found</h1>
        <Link to="/blog">
          <Button variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Back to blog
          </Button>
        </Link>
      </div>
    )
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <article className="pt-28 pb-24">
      <SeoHead
        title={`${post.title} | D EMPIRE LLP`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
      />
      <div className="mx-auto max-w-3xl px-6 space-y-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          All articles
        </Link>

        <header className="space-y-4">
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <Badge variant="mono">{post.category}</Badge>
            <span>{formatBlogDate(post.publishedAt)}</span>
            <span>· {post.readTime}</span>
          </div>
          <h1 className="text-[var(--text-4xl)] font-semibold">{post.title}</h1>
          <p className="text-lg text-[var(--text-secondary)]">{post.excerpt}</p>
        </header>

        <div className="space-y-5 border-y border-[var(--border-subtle)] py-8 text-base leading-relaxed text-[var(--text-secondary)]">
          {post.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <Card variant="glass" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[var(--text-primary)]">
              Want to implement this for your business?
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Explore our related service or speak with our Pune team.
            </p>
          </div>
          <Link to={`/services/${post.relatedServiceSlug}`}>
            <Button variant="primary" size="sm">
              Explore service
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>
        </Card>

        {related.length > 0 && (
          <div className="pt-6 space-y-4">
            <h2 className="text-xl font-semibold">Related articles</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Card key={item.slug} variant="elevated" className="space-y-2">
                  <Badge variant="mono">{item.category}</Badge>
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <Link
                    to={`/blog/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-secondary)]"
                  >
                    Read article <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
