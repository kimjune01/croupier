import { useEffect, useState } from 'react'
import { navigate } from '../App'
import SectionHeading from './ui/SectionHeading'

interface PostMeta {
  slug: string
  title: string
  date: string
  summary: string
}

export default function BlogRoll() {
  const [posts, setPosts] = useState<PostMeta[]>([])

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'posts.json')
      .then((r) => r.json())
      .then((d: PostMeta[]) => setPosts(d.sort((a, b) => b.date.localeCompare(a.date))))
  }, [])

  const formatDate = (d: string) => {
    const date = new Date(d + 'T00:00:00')
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault()
    navigate(path)
  }

  return (
    <section id="blog" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="From the blog"
          subtitle="Industry analysis and the case for advertiser-side attribution."
        />
        <div className="border border-card-border rounded-xl overflow-hidden divide-y divide-card-border/50">
          {posts.slice(0, 5).map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => handleClick(e, `/blog/${post.slug}`)}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-card-hover transition-colors group"
            >
              <time className="text-text-muted/50 font-mono text-xs w-14 shrink-0">
                {formatDate(post.date)}
              </time>
              <span className="text-sm font-medium group-hover:text-accent-green transition-colors truncate">
                {post.title}
              </span>
              <span className="ml-auto text-text-muted/30 text-xs shrink-0">{'\u2192'}</span>
            </a>
          ))}
        </div>
        {posts.length > 5 && (
          <div className="text-center mt-4">
            <a href="/blog" onClick={(e) => handleClick(e, '/blog')} className="text-sm text-accent-green hover:text-accent-green-hover transition-colors">
              View all {posts.length} posts {'\u2192'}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
