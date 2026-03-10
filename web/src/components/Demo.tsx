import { useState } from 'react'
import SectionHeading from './ui/SectionHeading'

type Phase = 'idle' | 'issue' | 'blind' | 'stamp' | 'pull' | 'embed' | 'carry' | 'verify' | 'done'

const PHASES: { phase: Phase; label: string; description: string }[] = [
  { phase: 'issue', label: '1. Issue', description: 'Advertiser creates a batch of signed coupons.' },
  { phase: 'blind', label: '2. Blind', description: 'Coupons are blinded so the exchange can\'t read them.' },
  { phase: 'stamp', label: '3. Stamp', description: 'Exchange counter-signs the batch manifest. Never sees inside.' },
  { phase: 'pull', label: '4. Pull', description: 'Publisher fetches the stamped coupon book.' },
  { phase: 'embed', label: '5. Embed', description: 'Coupon + batch proof go into the publisher\'s ad tags.' },
  { phase: 'carry', label: '6. Carry', description: 'Customer clicks an ad. The coupon rides to conversion.' },
  { phase: 'verify', label: '7. Verify', description: 'Advertiser checks both signatures. Real conversion.' },
  { phase: 'done', label: 'Done', description: 'Attribution verified. The exchange proved it was in the room.' },
]

// Clean SVG icon components
function KeyIcon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x - 10}, ${y - 10})`}>
      <circle cx={6} cy={6} r={4} fill="none" stroke={color} strokeWidth={1.5} />
      <line x1={10} y1={6} x2={20} y2={6} stroke={color} strokeWidth={1.5} />
      <line x1={16} y1={6} x2={16} y2={10} stroke={color} strokeWidth={1.5} />
      <line x1={19} y1={6} x2={19} y2={9} stroke={color} strokeWidth={1.5} />
    </g>
  )
}

function NewspaperIcon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x - 10}, ${y - 10})`}>
      <rect x={2} y={2} width={16} height={16} rx={2} fill="none" stroke={color} strokeWidth={1.5} />
      <line x1={5} y1={6} x2={15} y2={6} stroke={color} strokeWidth={1.2} />
      <line x1={5} y1={9} x2={12} y2={9} stroke={color} strokeWidth={1.2} />
      <line x1={5} y1={12} x2={14} y2={12} stroke={color} strokeWidth={1.2} />
      <line x1={5} y1={15} x2={10} y2={15} stroke={color} strokeWidth={1.2} />
    </g>
  )
}

function UserIcon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x - 10}, ${y - 10})`}>
      <circle cx={10} cy={7} r={4} fill="none" stroke={color} strokeWidth={1.5} />
      <path d="M2 18c0-4 4-7 8-7s8 3 8 7" fill="none" stroke={color} strokeWidth={1.5} />
    </g>
  )
}

function SpadeIcon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <text x={x} y={y + 5} textAnchor="middle" fontSize={16} fill={color} fontFamily="serif">{'\u2660'}</text>
  )
}

function Token({ x, y, blind, verified }: { x: number; y: number; blind: boolean; verified: boolean }) {
  const fill = verified ? '#10B981' : blind ? '#F59E0B' : '#FAFAF9'
  const textFill = '#0A0A0B'
  const label = verified ? '\u2713' : blind ? '?\u200A?\u200A?' : 'abc'
  return (
    <g style={{ transform: `translate(${x}px, ${y}px)`, transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}>
      {/* Glow */}
      <rect x={-22} y={-16} width={44} height={32} rx={6} fill={fill} opacity={0.15}
        style={{ filter: 'blur(4px)', transition: 'fill 0.5s' }} />
      {/* Card body */}
      <rect x={-20} y={-14} width={40} height={28} rx={5} fill={fill}
        opacity={blind && !verified ? 0.7 : 1}
        style={{ transition: 'fill 0.5s, opacity 0.5s' }} />
      {blind && !verified && (
        <rect x={-20} y={-14} width={40} height={28} rx={5} fill="none" stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="3 2" />
      )}
      {verified && (
        <rect x={-20} y={-14} width={40} height={28} rx={5} fill="none" stroke="#059669" strokeWidth={1.5} />
      )}
      <text x={0} y={5} textAnchor="middle" fontSize={12} fontWeight={600}
        fontFamily="JetBrains Mono, monospace" fill={textFill}>
        {label}
      </text>
    </g>
  )
}

function ActorCard({ x, y, label, active, children }: {
  x: number; y: number; label: string; active: boolean; children: React.ReactNode
}) {
  return (
    <g>
      {/* Glow behind card when active */}
      {active && (
        <rect x={x - 48} y={y - 38} width={96} height={76} rx={12}
          fill={label === 'Exchange' ? '#F59E0B' : '#10B981'} opacity={0.08}
          style={{ filter: 'blur(8px)' }} />
      )}
      <rect
        x={x - 44} y={y - 34} width={88} height={68} rx={10}
        fill="#1C1C1E"
        stroke={active ? (label === 'Exchange' ? '#F59E0B' : '#10B981') : '#2A2A2C'}
        strokeWidth={active ? 1.5 : 1}
        style={{ transition: 'stroke 0.4s, stroke-width 0.4s' }}
      />
      {children}
      <text x={x} y={y + 22} textAnchor="middle" fontSize={10}
        fill={active ? '#FAFAF9' : '#71717A'} fontFamily="Inter, sans-serif" fontWeight={500}
        style={{ transition: 'fill 0.4s' }}>
        {label}
      </text>
    </g>
  )
}

function AnimatedPath({ d, active, color }: { d: string; active: boolean; color: string }) {
  return (
    <path d={d} fill="none"
      stroke={active ? color : '#2A2A2C'}
      strokeWidth={active ? 1.5 : 1}
      strokeDasharray={active ? 'none' : '4 3'}
      opacity={active ? 1 : 0.5}
      style={{ transition: 'stroke 0.4s, opacity 0.4s, stroke-width 0.4s' }}
    />
  )
}

function ArrowHead({ x, y, rotation, active, color }: { x: number; y: number; rotation: number; active: boolean; color: string }) {
  return (
    <polygon
      points="-4,-3 4,0 -4,3"
      transform={`translate(${x}, ${y}) rotate(${rotation})`}
      fill={active ? color : '#2A2A2C'}
      opacity={active ? 1 : 0.4}
      style={{ transition: 'fill 0.4s, opacity 0.4s' }}
    />
  )
}

export default function Demo() {
  const [phaseIndex, setPhaseIndex] = useState(-1)

  const currentPhase = phaseIndex >= 0 && phaseIndex < PHASES.length ? PHASES[phaseIndex].phase : 'idle'

  const advance = () => {
    setPhaseIndex((i) => {
      if (i >= PHASES.length) return 0 // wrap around from "done" state
      return i + 1
    })
  }

  // Layout
  const W = 640
  const H = 180
  const advX = 70
  const relayX = 250
  const pubX = 430
  const custX = 570
  const midY = 90

  const getTokenPos = (phase: Phase) => {
    switch (phase) {
      case 'idle': return { x: advX, y: midY - 50 }
      case 'issue': return { x: advX, y: midY }
      case 'blind': return { x: (advX + relayX) / 2, y: midY }
      case 'stamp': return { x: relayX, y: midY }
      case 'pull': return { x: relayX, y: midY }
      case 'embed': return { x: pubX, y: midY }
      case 'carry': return { x: custX, y: midY }
      case 'verify': return { x: advX, y: midY }
      case 'done': return { x: advX, y: midY }
    }
  }

  const tokenPos = getTokenPos(currentPhase)
  const isBlind = ['blind', 'stamp', 'pull', 'embed', 'carry'].includes(currentPhase)
  const isVerified = currentPhase === 'verify' || currentPhase === 'done'

  // Which connections are active
  const seg1Active = ['issue', 'blind', 'stamp'].includes(currentPhase)
  const seg2Active = ['pull', 'embed'].includes(currentPhase)
  const seg3Active = currentPhase === 'carry'
  const returnActive = currentPhase === 'verify'

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="See it move."
          subtitle="Watch a coupon travel from advertiser to verified conversion."
        />

        <div className="bg-card border border-card-border rounded-2xl p-4 sm:p-8 overflow-hidden">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: 260 }}>
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Connection paths */}
            <AnimatedPath
              d={`M ${advX + 44} ${midY} L ${relayX - 44} ${midY}`}
              active={seg1Active} color="#10B981"
            />
            <ArrowHead x={relayX - 46} y={midY} rotation={0} active={seg1Active} color="#10B981" />

            <AnimatedPath
              d={`M ${relayX + 44} ${midY} L ${pubX - 44} ${midY}`}
              active={seg2Active} color="#10B981"
            />
            <ArrowHead x={pubX - 46} y={midY} rotation={0} active={seg2Active} color="#10B981" />

            <AnimatedPath
              d={`M ${pubX + 44} ${midY} L ${custX - 44} ${midY}`}
              active={seg3Active} color="#10B981"
            />
            <ArrowHead x={custX - 46} y={midY} rotation={0} active={seg3Active} color="#10B981" />

            {/* Return arc */}
            <AnimatedPath
              d={`M ${custX} ${midY + 34} C ${pubX} ${midY + 80}, ${relayX} ${midY + 80}, ${advX} ${midY + 34}`}
              active={returnActive} color="#10B981"
            />
            {returnActive && (
              <ArrowHead x={advX + 2} y={midY + 36} rotation={200} active={true} color="#10B981" />
            )}

            {/* Labels for connection segments */}
            {currentPhase === 'stamp' && (
              <text x={relayX} y={midY - 42} textAnchor="middle"
                fontSize={8} fill="#F59E0B" fontFamily="JetBrains Mono, monospace" opacity={0.8}>
                stamp batch
              </text>
            )}
            {seg1Active && currentPhase !== 'stamp' && (
              <text x={(advX + relayX) / 2} y={midY - 42} textAnchor="middle"
                fontSize={8} fill="#10B981" fontFamily="JetBrains Mono, monospace" opacity={0.8}>
                deposit
              </text>
            )}
            {seg2Active && (
              <text x={(relayX + pubX) / 2} y={midY - 42} textAnchor="middle"
                fontSize={8} fill="#10B981" fontFamily="JetBrains Mono, monospace" opacity={0.8}>
                fetch
              </text>
            )}
            {seg3Active && (
              <text x={(pubX + custX) / 2} y={midY - 42} textAnchor="middle"
                fontSize={8} fill="#10B981" fontFamily="JetBrains Mono, monospace" opacity={0.8}>
                click
              </text>
            )}
            {returnActive && (
              <text x={relayX} y={midY + 72} textAnchor="middle"
                fontSize={8} fill="#10B981" fontFamily="JetBrains Mono, monospace" opacity={0.8}>
                verify signature
              </text>
            )}

            {/* Actor cards */}
            <ActorCard x={advX} y={midY} label="Advertiser" active={['issue', 'verify', 'done'].includes(currentPhase)}>
              <KeyIcon x={advX} y={midY - 8} color={['issue', 'verify', 'done'].includes(currentPhase) ? '#10B981' : '#71717A'} />
            </ActorCard>

            <ActorCard x={relayX} y={midY} label="Exchange" active={['blind', 'stamp', 'pull'].includes(currentPhase)}>
              <SpadeIcon x={relayX} y={midY - 8} color={['blind', 'stamp', 'pull'].includes(currentPhase) ? '#F59E0B' : '#71717A'} />
            </ActorCard>

            <ActorCard x={pubX} y={midY} label="Publisher" active={['pull', 'embed'].includes(currentPhase)}>
              <NewspaperIcon x={pubX} y={midY - 8} color={['pull', 'embed'].includes(currentPhase) ? '#10B981' : '#71717A'} />
            </ActorCard>

            <ActorCard x={custX} y={midY} label="Customer" active={currentPhase === 'carry'}>
              <UserIcon x={custX} y={midY - 8} color={currentPhase === 'carry' ? '#10B981' : '#71717A'} />
            </ActorCard>

            {/* Animated token */}
            {currentPhase !== 'idle' && (
              <Token x={tokenPos.x} y={tokenPos.y - 44} blind={isBlind} verified={isVerified} />
            )}
          </svg>

          {/* Phase info + controls */}
          <div className="mt-6 flex items-start justify-between gap-4">
            <div className="flex-1 min-h-[48px]">
              {phaseIndex >= 0 && phaseIndex < PHASES.length ? (
                <div>
                  <span className="font-mono text-xs text-accent-green tracking-wide">{PHASES[phaseIndex].label}</span>
                  <p className="text-text-muted text-sm mt-1">{PHASES[phaseIndex].description}</p>
                </div>
              ) : phaseIndex >= PHASES.length ? (
                <div>
                  <span className="font-mono text-xs text-accent-green tracking-wide">Complete</span>
                  <p className="text-text-muted text-sm mt-1">Attribution verified. No middleman touched the proof.</p>
                </div>
              ) : (
                <p className="text-text-muted text-sm">Step through to watch the flow.</p>
              )}
            </div>
            <button
              onClick={advance}
              className="shrink-0 px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer bg-accent-green hover:bg-accent-green-hover text-white shadow-[0_0_20px_rgba(16,185,129,0.25)]"
            >
              {phaseIndex < 0 ? '\u25B6 Start' : phaseIndex >= PHASES.length ? '\u21BB Restart' : 'Next \u2192'}
            </button>
          </div>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-1.5 mt-5">
          {PHASES.map((p, i) => (
            <div
              key={p.phase}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === phaseIndex ? 'bg-accent-green w-6' : i < phaseIndex ? 'bg-accent-green/40 w-1.5' : 'bg-card-border w-1.5'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
