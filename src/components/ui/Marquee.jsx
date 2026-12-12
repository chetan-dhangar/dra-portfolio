import { cn } from '@/lib/utils'

// Infinite CSS marquee. Pauses on hover; disabled for reduced motion in index.css.
export default function Marquee({ children, reverse = false, duration = 30, className }) {
  return (
    <div
      className={cn(
        'group flex gap-(--gap) overflow-hidden [--gap:1rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
      style={{ '--duration': `${duration}s` }}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1 ? 'true' : undefined}
          className={cn(
            'flex shrink-0 animate-marquee gap-(--gap) group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}   