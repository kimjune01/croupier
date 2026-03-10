import { useEffect, useState } from 'react'
import { marked } from 'marked'

interface PostMeta {
  slug: string
  title: string
  date: string
  summary: string
}

marked.setOptions({
  gfm: true,
  breaks: false,
})

export default function BlogPost({ slug, onBack }: { slug: string; onBack: () => void }) {
  const [html, setHtml] = useState('')
  const [meta, setMeta] = useState<PostMeta | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'posts.json')
      .then((r) => r.json())
      .then((posts: PostMeta[]) => {
        const found = posts.find((p) => p.slug === slug)
        if (found) setMeta(found)
      })
  }, [slug])

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + `blog/${slug}.md`)
      .then((r) => {
        if (!r.ok) throw new Error('Not found')
        return r.text()
      })
      .then((md) => {
        const rendered = marked(md) as string
        setHtml(rendered)
      })
      .catch(() => setHtml('<p>Post not found.</p>'))
  }, [slug])

  const formatDate = (d: string) => {
    const date = new Date(d + 'T00:00:00')
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Top bar */}
      <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-card-border">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-text-muted hover:text-text transition-colors text-sm cursor-pointer flex items-center gap-1"
          >
            <span>{'\u2190'}</span> Back
          </button>
          <a href="/" onClick={(e) => { e.preventDefault(); onBack() }} className="font-display text-lg font-bold italic flex items-center gap-2">
            <span className="text-accent-gold">{'\u2660'}</span> Croupier
          </a>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-6 py-12">
        {meta && (
          <div className="mb-8">
            <time className="text-text-muted/60 font-mono text-sm">{formatDate(meta.date)}</time>
          </div>
        )}

        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <div className="border-t border-card-border mt-12 pt-8">
          <button
            onClick={onBack}
            className="text-accent-green hover:text-accent-green-hover transition-colors text-sm cursor-pointer"
          >
            {'\u2190'} Back to all posts
          </button>
        </div>
      </article>
    </div>
  )
}
