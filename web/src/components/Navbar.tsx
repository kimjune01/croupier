import { navigate } from '../App'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Advertisers', href: '#value-props' },
  { label: 'Publishers', href: '#value-props' },
  { label: 'Leaderboard', href: '#leaderboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/')) {
      e.preventDefault()
      navigate(href)
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-card-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" onClick={(e) => { e.preventDefault(); navigate('/') }} className="font-display text-xl font-bold tracking-tight italic flex items-center gap-2">
          <span className="text-accent-gold">&#9824;</span> Croupier
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/login"
            onClick={(e) => { e.preventDefault(); navigate('/login') }}
            className="text-sm text-accent-green hover:text-accent-green-hover transition-colors font-medium"
          >
            Log in
          </a>
        </div>
      </div>
    </nav>
  )
}
