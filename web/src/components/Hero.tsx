import Button from './ui/Button'

export default function Hero() {
  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      {/* Radial glow behind headline */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent-green/[0.07] rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Dealing suits — fade in staggered */}
        <div className="flex justify-center gap-3 mb-6">
          {['\u2660', '\u2665', '\u2666', '\u2663'].map((suit, i) => (
            <span
              key={suit}
              className="text-2xl opacity-0 animate-[fadeIn_0.5s_ease_forwards]"
              style={{
                animationDelay: `${i * 150}ms`,
                color: suit === '\u2665' || suit === '\u2666' ? '#F59E0B' : '#A1A1AA',
              }}
            >
              {suit}
            </span>
          ))}
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 italic leading-[1.1]">
          Ad attribution that{' '}
          <br className="hidden md:block" />
          can{'\u2019'}t be hijacked.
        </h1>

        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
          Cryptographic proof of conversion. Your signature, your numbers.
          <br className="hidden sm:block" />
          The platform never touches the evidence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            className="px-8 py-4 text-base"
            onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get early access
          </Button>
          <Button
            variant="outline"
            className="px-8 py-4 text-base"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See how it works
          </Button>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 animate-bounce">
          <svg className="mx-auto w-5 h-5 text-text-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
