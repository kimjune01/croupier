import SectionHeading from './ui/SectionHeading'

const MAILTO = 'mailto:june@june.kim?subject=Croupier%20Early%20Access&body=Hi%20June%2C%0A%0AI%27m%20interested%20in%20early%20access%20to%20Croupier.%0A%0ARole%3A%20%5BAdvertiser%20%2F%20Publisher%5D%0ACompany%3A%20%0AMonthly%20volume%3A%20%0A%0AThanks!'

export default function Signup() {
  return (
    <section id="signup" className="py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <SectionHeading title="Deal me in." subtitle="Get early access before the table fills up." />
        <a
          href={MAILTO}
          className="inline-block px-8 py-4 rounded-lg bg-accent-green hover:bg-accent-green-hover text-white font-medium transition-colors shadow-[0_0_30px_rgba(16,185,129,0.25)]"
        >
          Get early access
        </a>
        <p className="text-text-muted/50 text-sm mt-4">Opens your email client with a prefilled message.</p>
      </div>
    </section>
  )
}
