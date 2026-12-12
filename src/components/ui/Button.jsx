import { cn } from '@/lib/utils'

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition-[background-color,color,box-shadow,border-color] duration-300 disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-foreground text-background shadow-lg shadow-primary/20 hover:shadow-primary/40',
  outline: 'border border-border bg-background/50 backdrop-blur hover:border-foreground/30 hover:bg-muted',
  ghost: 'hover:bg-muted',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-12 px-6 text-sm sm:text-base',
  lg: 'h-14 px-8 text-base',
  icon: 'size-10',
}

export default function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  const typeProp = Comp === 'button' ? { type: 'button' } : {}
  return (
    <Comp {...typeProp} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </Comp>
  )
}