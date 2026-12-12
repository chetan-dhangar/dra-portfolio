import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { cn } from '@/lib/utils'

// Card with a soft light that follows the pointer.
export default function SpotlightCard({ children, className, ...props }) {
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const background = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, color-mix(in oklch, var(--primary) 22%, transparent), transparent 70%)`

  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set(event.clientX - rect.left)
    my.set(event.clientY - rect.top)
  }

  return (
    <motion.div
      onPointerMove={onPointerMove}
      className={cn('group relative overflow-hidden rounded-3xl border bg-card', className)}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  )
}