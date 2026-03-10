export default function Footer() {
  return (
    <footer className="border-t border-card-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6 text-sm text-text-muted">
            <a href="https://github.com/kimjune01/croupier" target="_blank" rel="noopener" className="hover:text-text transition-colors">
              GitHub
            </a>
            <a href="https://datatracker.ietf.org/doc/rfc9578/" target="_blank" rel="noopener" className="hover:text-text transition-colors">
              RFC 9578
            </a>
            <a href="https://june.kim/vector-space" target="_blank" rel="noopener" className="hover:text-text transition-colors">
              Read the full story
            </a>
          </div>
          <p className="text-text-muted text-xs text-center">
            MIT License
          </p>
        </div>
        <p className="font-display text-text-muted/60 text-center mt-8 italic">
          The croupier doesn{'\u2019'}t need to see the cards to run a fair game.
        </p>
        <p className="text-text-muted/40 text-xs text-center mt-4">
          By <a href="https://june.kim" className="hover:text-text-muted transition-colors underline">June Kim</a>{' \u00b7 '}
          <a href="https://june.kim/vector-space" className="hover:text-text-muted transition-colors underline">
            Learn more about vector space ads
          </a>
        </p>
      </div>
    </footer>
  )
}
