import { AnimatePresence, motion, useAnimationFrame, useMotionValue } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Placeholder from '@/components/ui/Placeholder'
import SocialIcon from '@/components/ui/SocialIcon'
import { highlights, instagramProfile } from '@/data/highlight'
import { useModal } from '@/hooks/useModal'
import { cn, easeOutExpo } from '@/lib/utils'

const STORY_MS = 5000
const HOLD_MS = 220

// Switching highlights rotates like the faces of a cube.
const cube = {
  enter: (dir) => ({ rotateY: dir > 0 ? 90 : -90, originX: dir > 0 ? 0 : 1, opacity: 0.5 }),
  center: { rotateY: 0, opacity: 1 },
  exit: (dir) => ({ rotateY: dir > 0 ? -90 : 90, originX: dir > 0 ? 1 : 0, opacity: 0.5 }),
}

export default function StoryViewer({ index, onChange, onClose }) {
  return (
    <AnimatePresence>
      {index !== null && <Viewer key="viewer" index={index} onChange={onChange} onClose={onClose} />}
    </AnimatePresence>
  )
}

function Viewer({ index, onChange, onClose }) {
  const [story, setStory] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)
  const progress = useMotionValue(0)
  const pressStart = useRef(0)
  const highlight = highlights[index]
  useModal(true, onClose)

  const goHighlight = (next, direction) => {
    if (next < 0 || next >= highlights.length) {
      setPaused(true)
      onClose()
      return
    }
    setDir(direction)
    setStory(direction > 0 ? 0 : highlights[next].stories.length - 1)
    progress.set(0)
    onChange(next)
  }

  const next = () => {
    if (story < highlight.stories.length - 1) {
      setStory(story + 1)
      progress.set(0)
    } else {
      goHighlight(index + 1, 1)
    }
  }

  const prev = () => {
    if (story > 0) {
      setStory(story - 1)
      progress.set(0)
    } else if (index > 0) {
      goHighlight(index - 1, -1)
    } else {
      progress.set(0)
    }
  }

  useAnimationFrame((_, delta) => {
    if (paused) return
    const value = progress.get() + delta / STORY_MS
    if (value >= 1) next()
    else progress.set(value)
  })

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === ' ') {
        event.preventDefault()
        setPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const pressHandlers = (action) => ({
    onPointerDown: () => {
      pressStart.current = performance.now()
      setPaused(true)
    },
    onPointerUp: () => setPaused(false),
    onPointerLeave: () => setPaused(false),
    onClick: () => {
      // A long press only pauses; a quick tap navigates.
      if (performance.now() - pressStart.current < HOLD_MS || pressStart.current === 0) action()
      pressStart.current = 0
    },
  })

  const current = highlight.stories[story]

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${highlight.title} highlight, story ${story + 1} of ${highlight.stories.length}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] grid place-items-center bg-black/90 backdrop-blur-xl"
    >
      <button
        type="button"
        onClick={() => goHighlight(index - 1, -1)}
        disabled={index === 0}
        aria-label="Previous highlight"
        className="absolute left-6 hidden size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-30 sm:grid"
      >
        <ChevronLeft className="size-6" />
      </button>
      <button
        type="button"
        onClick={() => goHighlight(index + 1, 1)}
        aria-label="Next highlight"
        className="absolute right-6 hidden size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:grid"
      >
        <ChevronRight className="size-6" />
      </button>

      <div className="relative h-full w-full [perspective:1400px] sm:aspect-[9/16] sm:h-[88vh] sm:w-auto">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={highlight.id}
            custom={dir}
            variants={cube}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: easeOutExpo }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.7 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 800) onClose()
            }}
            className="absolute inset-0 overflow-hidden bg-black [backface-visibility:hidden] sm:rounded-3xl"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={story}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1.04 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.4 }, scale: { duration: STORY_MS / 1000, ease: 'linear' } }}
                className="absolute inset-0"
              >
                <Placeholder src={current.image} alt={current.caption} gradient={current.gradient} emoji={highlight.emoji} />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 top-0 bg-linear-to-b from-black/60 to-transparent p-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <div className="flex gap-1">
                {highlight.stories.map((_, i) => (
                  <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">
                    <motion.div
                      className="h-full origin-left bg-white"
                      style={{ scaleX: i < story ? 1 : i === story ? progress : 0 }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3 text-white">
                <span className={cn('grid size-9 place-items-center rounded-full bg-linear-to-tr p-0.5', highlight.gradient)}>
                  <span className="grid size-full place-items-center rounded-full bg-black text-base">{highlight.emoji}</span>
                </span>
                <div className="flex-1 leading-tight">
                  <p className="text-sm font-semibold">{instagramProfile.handle}</p>
                  <p className="text-xs text-white/70">{highlight.title}</p>
                </div>
                <AnimatePresence>
                  {paused && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} aria-label="Paused">
                      <Pause className="size-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
                <button
                  type="button"
                  autoFocus
                  onClick={onClose}
                  aria-label="Close stories"
                  className="relative z-10 grid size-9 place-items-center rounded-full transition-colors hover:bg-white/15"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <button type="button" aria-label="Previous story" className="absolute top-24 bottom-28 left-0 w-1/3" {...pressHandlers(prev)} />
            <button type="button" aria-label="Next story" className="absolute top-24 right-0 bottom-28 w-2/3" {...pressHandlers(next)} />

            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-white">
              <AnimatePresence mode="wait">
                <motion.p
                  key={story}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="font-display text-xl font-semibold"
                >
                  {current.caption}
                </motion.p>
              </AnimatePresence>
              <a
                href={instagramProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur transition-colors hover:bg-white/25"
              >
                <SocialIcon id="instagram" className="size-4" /> View on Instagram
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}