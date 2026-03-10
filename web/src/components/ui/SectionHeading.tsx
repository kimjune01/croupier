interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 italic">{title}</h2>
      {subtitle && <p className="text-text-muted text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
}
