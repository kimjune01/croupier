import SectionHeading from './ui/SectionHeading'

const steps = [
  { number: 1, actor: 'Advertiser', action: 'Issue', description: 'Deposits a batch of signed coupons.', highlighted: true },
  { number: 2, actor: 'Exchange', action: 'Stamp', description: 'Counter-signs the batch manifest. Never sees coupon values.', highlighted: true },
  { number: 3, actor: 'Publisher', action: 'Pull', description: 'Fetches the book with batch proof and embeds in ad tags.', highlighted: true },
  { number: 4, actor: 'Customer', action: 'Carry', description: 'The coupon rides with the ad click through to conversion.', highlighted: false },
  { number: 5, actor: 'Advertiser', action: 'Verify', description: 'Checks both signatures and the Merkle inclusion proof.', highlighted: false },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="How it works"
          subtitle="The exchange is a pipe with a stamp, not a player."
        />
        <div className="grid md:grid-cols-5 gap-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`relative p-5 rounded-xl border ${
                step.highlighted
                  ? 'border-accent-green/40 bg-accent-green/5'
                  : 'border-card-border bg-card opacity-50'
              }`}
            >
              <div className={`text-xs font-mono mb-2 ${step.highlighted ? 'text-accent-green' : 'text-text-muted'}`}>
                Step {step.number} — {step.actor}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.action}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{step.description}</p>
              {step.highlighted && (
                <div className="absolute -top-2 -right-2 bg-accent-green text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
                  exchange
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-text-muted text-sm mt-8">
          Steps 1-3 touch the exchange. Steps 4-5 never do.
        </p>
      </div>
    </section>
  )
}
