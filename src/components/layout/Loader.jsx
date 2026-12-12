import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect } from 'react'
import { profile } from '@/data/profile'
import { useLenis } from '@/hooks/context'

const YEAR = new Date().getFullYear()
const curtain = [0.76, 0, 0.24, 1]

// Intro: name rises letter by letter, counter runs to 100, then a curtain wipes up.
export default function Loader({ onDone }) {
  const { stop, start } = useLenis()
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const bar = useTransform(count, [0, 100], [0, 1])
  const name = `${profile.firstName} ${profile.lastName}`

  useEffect(() => {
    stop()
    let timeout
    const controls = animate(count, 100, {
      duration: 2.1,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        timeout = setTimeout(onDone, 250)
      },
    })
    return () => {
      controls.stop()
      clearTimeout(timeout)
      start()
    }
  }, [count, onDone, stop, start])

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: curtain }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-foreground p-6 text-background sm:p-10"
    >
      <div className="flex justify-between text-xs tracking-[0.25em] uppercase opacity-60">
        <span>Portfolio ©{YEAR}</span>
        <span>{profile.roles[0]}</span>
      </div>

      <h2 aria-hidden="true" className="font-display text-[13vw] leading-none font-bold tracking-tight sm:text-8xl">
        {Array.from(name).map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block whitespace-pre"
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.8, ease: curtain, delay: 0.15 + i * 0.05 }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </h2>

      <div>
        <div className="flex items-end justify-between">
          <span className="max-w-[12rem] text-sm opacity-60">{profile.tagline}</span>
          <span className="font-display text-[22vw] leading-[0.8] font-bold tabular-nums sm:text-[11rem]">
            <motion.span>{rounded}</motion.span>
            <span className="text-[0.4em] align-top">%</span>
          </span>
        </div>
        <motion.div style={{ scaleX: bar }} className="mt-6 h-px origin-left bg-background" />
      </div>
    </motion.div>
  )
}