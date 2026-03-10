import { useState, useEffect, useRef, useCallback } from 'react'

const EMOJIS = [
  '\u2660\uFE0F', '\u2665\uFE0F', '\u2666\uFE0F', '\u2663\uFE0F', // suits
  '\uD83C\uDCCF', '\uD83C\uDFB0', '\uD83C\uDFB2',                 // joker, slot, dice
  '\uD83C\uDFB4', '\uD83E\uDE99',                                   // flower cards, coin
  '\uD83D\uDCB0', '\uD83D\uDCB5', '\uD83D\uDCB3',                 // money bag, bills, card
  '\uD83E\uDD11', '\uD83C\uDFC6', '\uD83C\uDF78',                 // rich face, trophy, cocktail
  '\uD83C\uDF1F',                                                    // star
]

interface Particle {
  id: number
  emoji: string
  x: number
  y: number
  vx: number
  vy: number
  spin: number
  rotation: number
  scale: number
  opacity: number
  born: number
}

const WARNINGS = [
  '',
  'That button is decorative.',
  'Still decorative.',
  'We literally said no login.',
  'The croupier does not authenticate.',
  'Are you trying to break in to a card table?',
  'Security! Someone is pressing buttons!',
  'Fine. Press it again. See what happens.',
  'Nothing. Nothing happens.',
]

export default function Login({ onBack }: { onBack: () => void }) {
  const [particles, setParticles] = useState<Particle[]>([])
  const [pressCount, setPressCount] = useState(0)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [shakeKey, setShakeKey] = useState(0)
  const animFrame = useRef<number>(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const spawnEmojis = useCallback((e: React.MouseEvent) => {
    const clickX = e.clientX
    const clickY = e.clientY
    const burst = 0.6 + Math.random() * 1.2

    const newParticles: Particle[] = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      x: clickX,
      y: clickY,
      vx: (Math.random() - 0.5) * 1000 * burst,
      vy: (-600 - Math.random() * 500) * burst,
      spin: (Math.random() - 0.5) * 1200,
      rotation: 0,
      scale: 0.6 + Math.random() * 0.8,
      opacity: 1,
      born: performance.now(),
    }))

    setParticles(prev => [...prev, ...newParticles])
    setPressCount(prev => prev + 1)
    setShakeKey(prev => prev + 1)
  }, [])

  // Physics loop
  useEffect(() => {
    if (particles.length === 0) return

    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      setParticles(prev => {
        const alive = prev
          .map(p => {
            const age = (now - p.born) / 1000
            return {
              ...p,
              x: p.x + p.vx * dt,
              y: p.y + p.vy * dt,
              vy: p.vy + 1800 * dt, // gravity
              rotation: p.rotation + p.spin * dt,
              opacity: age > 2 ? Math.max(0, 1 - (age - 2) * 2) : 1,
            }
          })
          .filter(p => (performance.now() - p.born) < 3000)
        return alive
      })

      animFrame.current = requestAnimationFrame(tick)
    }

    animFrame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animFrame.current)
  }, [particles.length > 0]) // eslint-disable-line react-hooks/exhaustive-deps

  const warning = pressCount > 0 && pressCount < WARNINGS.length
    ? WARNINGS[pressCount]
    : pressCount >= WARNINGS.length
    ? `Press count: ${pressCount}. This is a cry for help.`
    : ''

  return (
    <div ref={containerRef} className="min-h-screen bg-bg text-text flex flex-col relative overflow-hidden">
      {/* Emoji particles */}
      {particles.map(p => (
        <span
          key={p.id}
          className="fixed pointer-events-none text-3xl md:text-4xl z-50"
          style={{
            left: p.x,
            top: p.y,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg) scale(${p.scale})`,
            opacity: p.opacity,
          }}
        >
          {p.emoji}
        </span>
      ))}

      {/* Top bar */}
      <nav className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-card-border">
        <div className="max-w-md mx-auto px-6 h-16 flex items-center gap-4">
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

      {/* Login form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">{'\u2660'}</div>
            <h1 className="font-display text-2xl font-bold italic">Sign in to Croupier</h1>
            <p className="text-text-muted text-sm mt-2">Enter your credentials to continue</p>
          </div>

          <div
            key={shakeKey}
            className="bg-card border border-card-border rounded-xl p-6"
            style={shakeKey > 0 ? { animation: 'loginShake 0.5s ease-in-out' } : undefined}
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dealer@croupier.io"
                  className="w-full px-3 py-2.5 rounded-lg bg-bg border border-card-border text-sm placeholder:text-text-muted/40 focus:outline-none focus:border-accent-green/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={'\u2022'.repeat(12)}
                  className="w-full px-3 py-2.5 rounded-lg bg-bg border border-card-border text-sm placeholder:text-text-muted/40 focus:outline-none focus:border-accent-green/50 transition-colors"
                />
              </div>

              <button
                onClick={spawnEmojis}
                className="w-full py-2.5 rounded-lg bg-accent-green hover:bg-accent-green-hover text-white font-medium text-sm transition-colors cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.2)]"
              >
                Sign in
              </button>

              <div className="flex items-center justify-between text-xs text-text-muted">
                <button onClick={spawnEmojis} className="hover:text-text transition-colors cursor-pointer">Forgot password?</button>
                <button onClick={spawnEmojis} className="hover:text-text transition-colors cursor-pointer">Create account</button>
              </div>
            </div>
          </div>

          {/* Warning text */}
          <div className="h-12 flex items-center justify-center mt-4">
            {warning && (
              <p className="text-text-muted/60 text-sm text-center animate-[fadeIn_0.3s_ease-out]">{warning}</p>
            )}
          </div>

          {/* Fake SSO buttons */}
          <div className="mt-2 space-y-2.5">
            <div className="flex items-center gap-3 text-text-muted/30 text-xs">
              <div className="flex-1 h-px bg-card-border" />
              <span>or continue with</span>
              <div className="flex-1 h-px bg-card-border" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Google', 'GitHub', 'SSO'].map(provider => (
                <button
                  key={provider}
                  onClick={spawnEmojis}
                  className="py-2 rounded-lg border border-card-border text-sm text-text-muted hover:text-text hover:border-card-hover transition-colors cursor-pointer"
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
