import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'

const problems = [
  {
    suit: '\u2660',
    title: 'Hijacked at checkout',
    description: 'Browser extensions like Honey inject affiliate codes at the last second, diverting commission from the publisher who actually drove the sale.',
  },
  {
    suit: '\u2666',
    title: 'Unverifiable placements',
    description: 'Advertisers pay for impressions and clicks they can never independently audit. The platform marks its own homework.',
  },
  {
    suit: '\u2663',
    title: 'Marking your own homework',
    description: 'When the entity measuring performance is the same one selling inventory, inflated numbers are a feature, not a bug.',
  },
]

export default function Problem() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="The house always wins."
          subtitle={'Today\u2019s ad attribution is broken by design.'}
        />
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <Card key={p.title}>
              <div className="text-accent-gold text-2xl mb-3">{p.suit}</div>
              <h3 className="text-lg font-semibold mb-3">{p.title}</h3>
              <p className="text-text-muted leading-relaxed">{p.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
