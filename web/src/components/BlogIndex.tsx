import { useEffect, useState } from 'react'
import { navigate } from '../App'

interface PostMeta {
  slug: string
  title: string
  date: string
  summary: string
}

export default function BlogIndex({ onBack }: { onBack: () => void }) {
  const [posts, setPosts] = useState<PostMeta[]>([])

  useEffect(() => {
    window.scrollTo(0, 0)
    fetch(import.meta.env.BASE_URL + 'posts.json')
      .then((r) => r.json())
      .then((d: PostMeta[]) => setPosts(d.sort((a, b) => b.date.localeCompare(a.date))))
  }, [])

  const formatDate = (d: string) => {
    const date = new Date(d + 'T00:00:00')
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-card-border">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-text-muted hover:text-text transition-colors text-sm cursor-pointer flex items-center gap-1"
          >
            <span>{'\u2190'}</span> Home
          </button>
          <a href="/" onClick={(e) => { e.preventDefault(); onBack() }} className="font-display text-lg font-bold italic flex items-center gap-2">
            <span className="text-accent-gold">{'\u2660'}</span> Croupier
          </a>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold italic mb-2">Blog</h1>
        <p className="text-text-muted mb-10">Industry analysis and the case for advertiser-side attribution.</p>

        <div className="space-y-8">
          {posts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => { e.preventDefault(); navigate(`/blog/${post.slug}`) }}
              className="block group"
            >
              <time className="text-text-muted/50 font-mono text-xs">{formatDate(post.date)}</time>
              <h2 className="font-semibold text-lg mt-1 group-hover:text-accent-green transition-colors">
                {post.title}
              </h2>
              <p className="text-text-muted text-sm mt-1 leading-relaxed">{post.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
