import { useState } from 'react'
import SectionHeading from './ui/SectionHeading'

const advertiserProps = [
  { title: 'Bring your own key', description: 'Safety deposit box pattern — you hold the only key. The relay stores what it cannot read.' },
  { title: 'Know which channels convert', description: 'Your signature, your numbers. Attribution you can independently verify.' },
  { title: 'A UTM replacement that proves something', description: 'Cryptographic coupons replace guesswork query params with verifiable tokens.' },
  { title: 'Zero switching cost', description: 'Open source, self-host anytime. No lock-in, no proprietary SDK.' },
]

const publisherProps = [
  { title: 'Prove your inventory is real', description: 'Verified conversion rates that advertisers can trust because they signed the tokens themselves.' },
  { title: 'Plugin, not a platform', description: 'Drop-in to your existing ad infrastructure. No migration, no middleware.' },
  { title: 'Niche beats scale', description: '5K listeners at 12% beats 10M pageviews at 0.01%. Quality inventory finally gets priced correctly.' },
  { title: 'Restaurant reviews for ad inventory', description: 'A public leaderboard of verified conversion rates. Good publishers rise to the top.' },
]

export default function ValueProps() {
  const [tab, setTab] = useState<'advertisers' | 'publishers'>('advertisers')

  return (
    <section id="value-props" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Why Croupier?" />

        {/* Mobile tabs */}
        <div className="flex md:hidden gap-2 mb-8 justify-center">
          <button
            onClick={() => setTab('advertisers')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              tab === 'advertisers' ? 'bg-accent-green text-white' : 'bg-card text-text-muted'
            }`}
          >
            For Advertisers
          </button>
          <button
            onClick={() => setTab('publishers')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              tab === 'publishers' ? 'bg-accent-green text-white' : 'bg-card text-text-muted'
            }`}
          >
            For Publishers
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Advertisers */}
          <div className={`${tab === 'publishers' ? 'hidden md:block' : ''}`}>
            <h3 className="text-xl font-semibold mb-6 text-accent-green">For Advertisers</h3>
            <div className="space-y-6">
              {advertiserProps.map((p) => (
                <div key={p.title}>
                  <h4 className="font-medium mb-1">{p.title}</h4>
                  <p className="text-text-muted leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Publishers */}
          <div className={`${tab === 'advertisers' ? 'hidden md:block' : ''}`}>
            <h3 className="text-xl font-semibold mb-6 text-accent-gold">For Publishers</h3>
            <div className="space-y-6">
              {publisherProps.map((p) => (
                <div key={p.title}>
                  <h4 className="font-medium mb-1">{p.title}</h4>
                  <p className="text-text-muted leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
