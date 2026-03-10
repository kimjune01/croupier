import SectionHeading from './ui/SectionHeading'

const tiers = [
  {
    name: 'Self-Hosted',
    price: 'Free',
    period: 'forever',
    description: 'Run the relay yourself. MIT licensed, no strings.',
    features: [
      'Full source code on GitHub',
      'Unlimited coupon batches',
      'Your infrastructure, your rules',
      'Community support',
    ],
    cta: 'View on GitHub',
    href: 'https://github.com/kimjune01/croupier',
    highlighted: false,
  },
  {
    name: 'Managed',
    price: '$99',
    period: '/mo',
    description: 'We run the relay. You run your business.',
    features: [
      'Hosted relay with 99.9% uptime',
      'Up to 50K coupon verifications/mo',
      'Publisher & advertiser dashboards',
      'Leaderboard listing included',
      'Priority support',
    ],
    cta: 'Get started',
    href: '#signup',
    highlighted: true,
  },
  {
    name: 'Scale',
    price: '$499',
    period: '/mo',
    description: 'For networks running serious volume.',
    features: [
      'Everything in Managed',
      'Unlimited verifications',
      'Custom domain relay',
      'API rate limits removed',
      'Dedicated support channel',
      'SLA guarantee',
    ],
    cta: 'Talk to us',
    href: '#signup',
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Pricing"
          subtitle="The code is open. The hosting is optional. We charge for infrastructure convenience, never a cut of your ad spend."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-xl p-6 flex flex-col ${
                tier.highlighted
                  ? 'bg-card border-2 border-accent-green relative'
                  : 'bg-card border border-card-border'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-green text-white text-xs font-mono px-3 py-0.5 rounded-full">
                  most popular
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-1">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-bold ${tier.highlighted ? 'text-accent-green' : ''}`}>
                    {tier.price}
                  </span>
                  <span className="text-text-muted text-sm">{tier.period}</span>
                </div>
              </div>
              <p className="text-text-muted text-sm mb-6">{tier.description}</p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-text-muted">
                    <span className="text-accent-green mt-0.5 text-xs">{'\u2713'}</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={tier.href}
                target={tier.href.startsWith('http') ? '_blank' : undefined}
                rel={tier.href.startsWith('http') ? 'noopener' : undefined}
                className={`block text-center px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                  tier.highlighted
                    ? 'bg-accent-green hover:bg-accent-green-hover text-white shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                    : 'border border-card-border hover:border-text-muted/40 text-text-muted hover:text-text'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-text-muted/50 text-sm mt-8">
          Like Plausible, PostHog, or Supabase{'\u2009\u2014\u2009'}open source with a managed option. Self-host for free, pay us to not think about it.
        </p>
      </div>
    </section>
  )
}
