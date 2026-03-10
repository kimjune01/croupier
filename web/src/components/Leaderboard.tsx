import { useEffect, useState } from 'react'
import SectionHeading from './ui/SectionHeading'

interface Publisher {
  publisher: string
  vertical: string
  conversionRate: number
  impressions: number
}

interface Advertiser {
  advertiser: string
  vertical: string
  redemptionRate: number
  settlementRate: number
  volume: number
}

type Tab = 'publishers' | 'advertisers'

export default function Leaderboard() {
  const [pubData, setPubData] = useState<Publisher[]>([])
  const [advData, setAdvData] = useState<Advertiser[]>([])
  const [tab, setTab] = useState<Tab>('publishers')

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'leaderboard.json')
      .then((r) => r.json())
      .then((d: Publisher[]) => setPubData(d.sort((a, b) => b.conversionRate - a.conversionRate)))
    fetch(import.meta.env.BASE_URL + 'advertiser-leaderboard.json')
      .then((r) => r.json())
      .then((d: Advertiser[]) => setAdvData(d.sort((a, b) => b.redemptionRate - a.redemptionRate)))
  }, [])

  const formatNumber = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
    return n.toString()
  }

  return (
    <section id="leaderboard" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Two leaderboards."
          subtitle="Both sides prove their quality. The exchange counts envelopes in both directions."
        />

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-card border border-card-border rounded-lg p-1 w-fit mx-auto">
          <button
            onClick={() => setTab('publishers')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${
              tab === 'publishers'
                ? 'bg-accent-green/15 text-accent-green'
                : 'text-text-muted hover:text-text'
            }`}
          >
            Publisher leaderboard
          </button>
          <button
            onClick={() => setTab('advertisers')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${
              tab === 'advertisers'
                ? 'bg-accent-gold/15 text-accent-gold'
                : 'text-text-muted hover:text-text'
            }`}
          >
            Advertiser leaderboard
          </button>
        </div>

        <div className="overflow-x-auto relative">
          <div className="absolute top-2 right-2 px-2 py-1 rounded bg-accent-gold/10 text-accent-gold text-[10px] font-mono uppercase tracking-wider z-10">
            Preview
          </div>
          <div className="h-6" />

          {tab === 'publishers' ? (
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-card-border text-text-muted text-sm">
                  <th className="pb-3 pr-4 font-medium">#</th>
                  <th className="pb-3 pr-4 font-medium">Publisher</th>
                  <th className="pb-3 pr-4 font-medium hidden sm:table-cell">Vertical</th>
                  <th className="pb-3 pr-4 font-medium text-right">Conv. Rate</th>
                  <th className="pb-3 font-medium text-right">Impressions</th>
                </tr>
              </thead>
              <tbody>
                {pubData.map((row, i) => (
                  <tr
                    key={row.publisher}
                    className={`border-b border-card-border/50 ${row.conversionRate < 0.1 ? 'opacity-40' : ''}`}
                  >
                    <td className="py-3 pr-4 text-sm">
                      {i < 3 ? (
                        <span className="text-accent-gold font-semibold">{i + 1}</span>
                      ) : (
                        <span className="text-text-muted">{i + 1}</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-medium text-sm">{row.publisher}</td>
                    <td className="py-3 pr-4 text-text-muted text-sm hidden sm:table-cell">{row.vertical}</td>
                    <td className="py-3 pr-4 text-right font-mono text-sm">
                      <span className={i < 3 ? 'text-accent-green' : ''}>{row.conversionRate}%</span>
                    </td>
                    <td className="py-3 text-right text-text-muted font-mono text-sm">
                      {formatNumber(row.impressions)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-card-border text-text-muted text-sm">
                  <th className="pb-3 pr-4 font-medium">#</th>
                  <th className="pb-3 pr-4 font-medium">Advertiser</th>
                  <th className="pb-3 pr-4 font-medium hidden sm:table-cell">Vertical</th>
                  <th className="pb-3 pr-4 font-medium text-right">Redemption</th>
                  <th className="pb-3 pr-4 font-medium text-right hidden sm:table-cell">Settlement</th>
                  <th className="pb-3 font-medium text-right">Volume</th>
                </tr>
              </thead>
              <tbody>
                {advData.map((row, i) => (
                  <tr
                    key={row.advertiser}
                    className={`border-b border-card-border/50 ${row.redemptionRate < 0.5 ? 'opacity-40' : ''}`}
                  >
                    <td className="py-3 pr-4 text-sm">
                      {i < 3 ? (
                        <span className="text-accent-gold font-semibold">{i + 1}</span>
                      ) : (
                        <span className="text-text-muted">{i + 1}</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-medium text-sm">{row.advertiser}</td>
                    <td className="py-3 pr-4 text-text-muted text-sm hidden sm:table-cell">{row.vertical}</td>
                    <td className="py-3 pr-4 text-right font-mono text-sm">
                      <span className={i < 3 ? 'text-accent-green' : ''}>{row.redemptionRate}%</span>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-sm hidden sm:table-cell">
                      <span className={row.settlementRate >= 99 ? 'text-accent-green' : row.settlementRate >= 90 ? 'text-accent-gold' : 'text-red-400'}>
                        {row.settlementRate}%
                      </span>
                    </td>
                    <td className="py-3 text-right text-text-muted font-mono text-sm">
                      {formatNumber(row.volume)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p className="text-center text-text-muted text-sm mt-6">
          {tab === 'publishers'
            ? 'Advertisers browse before buying. Restaurant reviews, but for ad inventory.'
            : "Publishers see that coupons convert, not what they're worth. Margins stay opaque."}
        </p>
      </div>
    </section>
  )
}
