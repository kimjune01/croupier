interface CardProps {
  children: React.ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-card border border-card-border rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}
