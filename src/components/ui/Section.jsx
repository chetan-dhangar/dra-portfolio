import { cn } from '@/lib/utils'

export default function Section({ id, className, innerClassName, children, ...props }) {
  return (
    <section id={id} className={cn('relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32', className)} {...props}>
      <div className={cn('mx-auto max-w-6xl', innerClassName)}>{children}</div>
    </section>
  )
}