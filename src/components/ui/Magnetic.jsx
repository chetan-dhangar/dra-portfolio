import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

const springConfig = { stiffness: 220, damping: 15, mass: 0.3 }

// Pulls its child toward the mouse pointer. Touch input is ignored.
export default function Magnetic({ children, strength = 0.35, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, springConfig)
  const sy = useSpring(y, springConfig)

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  )
}