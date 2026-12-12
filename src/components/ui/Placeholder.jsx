import { cn } from '@/lib/utils'

export default function Placeholder({ src, alt = '', gradient = '', emoji, label }) {
  return (
    <div
      className={cn('relative isolate grid size-full min-h-24 place-items-center overflow-hidden bg-linear-to-br', gradient)}
    >
      {emoji && <span aria-hidden="true" className="select-none text-6xl drop-shadow-md">{emoji}</span>}
      {label && <span className="absolute inset-x-4 bottom-4 z-10 text-center font-display text-xl font-bold text-white drop-shadow-lg">{label}</span>}
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          onError={(event) => { event.currentTarget.style.display = 'none' }}
        />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 to-transparent" />
    </div>
  )
}