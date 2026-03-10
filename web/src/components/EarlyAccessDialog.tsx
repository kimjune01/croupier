interface EarlyAccessDialogProps {
  open: boolean
  onClose: () => void
}

export default function EarlyAccessDialog({ open, onClose }: EarlyAccessDialogProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-card-border rounded-2xl p-8 max-w-lg w-full text-center">
        <div className="text-4xl mb-4">&#9824;</div>
        <h2 className="font-display text-2xl font-bold mb-3 italic">You're early.</h2>
        <p className="text-text-muted leading-relaxed mb-4">
          Croupier is pre-launch. You're not signing up for a waitlist —
          you're getting in early enough to shape what this becomes.
        </p>
        <p className="text-text-muted leading-relaxed mb-6">
          We're looking for founding advertisers and publishers who want to
          build the attribution layer they actually trust. If that's you,
          this could be <span className="text-accent-gold font-medium">your startup</span> as much as ours.
        </p>
        <div className="flex flex-col gap-3">
          <a
            href="mailto:june@croupier.dev?subject=Early%20Access%20—%20Let's%20Talk"
            className="inline-block px-6 py-3 rounded-lg font-medium text-sm bg-accent-green hover:bg-accent-green-hover text-white transition-colors"
          >
            Let's talk
          </a>
          <button
            onClick={onClose}
            className="text-text-muted text-sm hover:text-text transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
