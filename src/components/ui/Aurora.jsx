import { cn } from '@/lib/utils'

// Drifting blurred colour blobs over a faded grid.
export default function Aurora({ className }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}>
      <div className="absolute -top-1/4 -left-1/4 size-[70vmax] rounded-full bg-primary/25 blur-3xl will-change-transform animate-aurora" />
      <div className="absolute top-1/4 -right-1/4 size-[60vmax] rounded-full bg-accent-2/20 blur-3xl will-change-transform animate-aurora [animation-delay:-6s]" />
      <div className="absolute -bottom-1/3 left-1/4 size-[55vmax] rounded-full bg-accent/20 blur-3xl will-change-transform animate-aurora [animation-delay:-12s]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
    </div>
  )
}