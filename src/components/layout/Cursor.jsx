import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

const INTERACTIVE = '[data-cursor-text], a, button, [role="button"], input, textarea, select, label, [cmdk-item]'

// Blend-mode cursor for mouse users only. Grows over links; shows a label over [data-cursor-text].
export default function Cursor() {
  const finePointer = useMediaQuery('(pointer: fine) and (hover: hover)')
  const reduce = useReducedMotion()
  if (!finePointer || reduce) return null
  return <CursorInner />
}

function CursorInner() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 400, damping: 35, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 400, damping: 35, mass: 0.5 })
  const [state, setState] = useState({ variant: 'default', text: '' })
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const update = (variant, text = '') => {
      setState((prev) => (prev.variant === variant && prev.text === text ? prev : { variant, text }))
    }

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE) : null
      if (!target) update('default')
      else if (target.dataset.cursorText) update('text', target.dataset.cursorText)
      else if (target.matches('input, textarea, select')) update('input')
      else update('link')
    }

    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [x, y])

  const size = { default: 36, link: 64, text: 80, input: 4 }[state.variant]
  const isText = state.variant === 'text'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300]">
      <motion.div style={{ x: ringX, y: ringY }} className="absolute top-0 left-0">
        <motion.div
          animate={{
            width: size,
            height: size,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.8 : 1,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className={cn(
            'grid place-items-center rounded-full',
            isText
              ? 'bg-primary text-xs font-semibold tracking-wide text-primary-foreground uppercase'
              : 'border border-white mix-blend-difference',
            (state.variant === 'link' || state.variant === 'input') && 'bg-white'
          )}
        >
          {isText && state.text}
        </motion.div>
        <motion.div 
        animate={{ opacity: visible && !isText ? 1 : 0 }}
        className="size-1.5 -translate-x-1/2 rounted-full bg-white mix-blend-difference"
        />
      </motion.div>
    </div>
  )
}