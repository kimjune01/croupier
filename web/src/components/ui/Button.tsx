interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
}

export default function Button({ children, variant = 'primary', onClick, type = 'button', className = '' }: ButtonProps) {
  const base = 'px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer'
  const variants = {
    primary: 'bg-accent-green hover:bg-accent-green-hover text-white shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.35)]',
    secondary: 'bg-card border border-card-border hover:bg-card-hover text-text',
    outline: 'border border-text-muted/30 hover:border-accent-green text-text-muted hover:text-text',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
