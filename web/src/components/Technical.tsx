import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'

const credentials = [
  {
    title: 'Blind signatures since 1983',
    description: "David Chaum\u2019s protocol for signing messages without seeing their contents. Proven cryptography, not a blockchain.",
  },
  {
    title: 'Privacy Pass (RFC 9578)',
    description: 'IETF standard used by Apple Private Access Tokens and Brave. Battle-tested at internet scale.',
  },
  {
    title: '250 lines of TypeScript',
    description: 'The entire relay is a thin routing layer. Audit it over lunch.',
  },
]

const codeSnippet = `# Try it yourself — takes 30 seconds

git clone https://github.com/kimjune01/cryptographic-coupons
cd cryptographic-coupons && pnpm install
pnpm run demo    # full sign → distribute → redeem → verify flow

# Or run the relay
git clone https://github.com/kimjune01/croupier
cd croupier && pnpm install
pnpm run demo    # deposit → pull → verify through the relay`

export default function Technical() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Built on standards, not hype."
          subtitle="Cryptography from 1983. An IETF RFC from 2024. TypeScript you can read."
        />
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {credentials.map((c) => (
            <Card key={c.title}>
              <h3 className="text-lg font-semibold mb-3">{c.title}</h3>
              <p className="text-text-muted leading-relaxed">{c.description}</p>
            </Card>
          ))}
        </div>
        <div className="bg-card border border-card-border rounded-xl p-6 overflow-x-auto">
          <pre className="font-mono text-sm text-text-muted leading-relaxed">
            <code>{codeSnippet}</code>
          </pre>
        </div>
        <div className="flex gap-4 mt-6 justify-center">
          <a
            href="https://github.com/kimjune01/cryptographic-coupons"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent-green hover:text-accent-green-hover transition-colors"
          >
            cryptographic-coupons {'\u2197'}
          </a>
          <a
            href="https://github.com/kimjune01/croupier"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent-green hover:text-accent-green-hover transition-colors"
          >
            croupier relay {'\u2197'}
          </a>
        </div>
      </div>
    </section>
  )
}
