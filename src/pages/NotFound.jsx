import { motion } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import Button from '@/components/ui/Button'

export default function NotFound() {
  const constraints = useRef(null)

  return (
    <section ref={constraints} className="relative grid min-h-svh place-items-center overflow-hidden px-5 pt-20 text-center">
      <div>
        <div role="img" className="flex justify-center gap-2 font-display text-[9rem] leading-none font-bold sm:text-[14rem]" aria-label="404">
          {['4', '0', '4'].map((digit, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              initial={{ y: -300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12, delay: i * 0.12 }}
              className="inline-block"
            >
              <motion.span
                animate={{ y: [0, -24, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1 + i * 0.25 }}
                className="inline-block"
              >
                <motion.span
                  drag
                  dragConstraints={constraints}
                  dragElastic={0.6}
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.15, rotate: i === 1 ? 20 : -12 }}
                  data-cursor-text="Drag"
                  className="text-gradient inline-block cursor-grab touch-none select-none active:cursor-grabbing"
                >
                  {digit}
                </motion.span>
              </motion.span>
            </motion.span>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">We can't find that page</h1>
          <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
            The link may be broken or the page may have moved. Go back home to keep exploring.
          </p>
          <Button as={Link} to="/" viewTransition className="mt-8">
            Go to the home page
          </Button>
        </motion.div>
      </div>
    </section>
  )
}