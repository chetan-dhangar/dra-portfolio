import { AnimatePresence, motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Placeholder from '@/components/ui/Placeholder'
import SectionHeading from '@/components/ui/SectionHeader'
import { workImages } from '@/data/profile'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useModal } from '@/hooks/useModal'
import { cn, easeOutExpo, spring } from '@/lib/utils'

export default function WorkGallery() {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [active, setActive] = useState(null)

  return (
    <section id="work" className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionHeading
          eyebrow="Work"
          title="Moments from practice"
          description={
            isDesktop ? 'Keep scrolling: the gallery moves sideways.' : 'Swipe through, and tap a card to open it.'
          }
          className="mb-8 sm:mb-0"
        />
      </div>
      {isDesktop ? <HorizontalTrack onOpen={setActive} /> : <SwipeTrack onOpen={setActive} />}
      <Lightbox item={active} onClose={() => setActive(null)} />
    </section>
  )
}

// Vertical scroll drives a horizontal track inside a sticky viewport.
function HorizontalTrack({ onOpen }) {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const distance = useMotionValue(0)
  const [height, setHeight] = useState('100vh')

  useEffect(() => {
    const el = trackRef.current
    const measure = () => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth)
      distance.set(d)
      setHeight(`calc(100vh + ${d}px)`)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [distance])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(() => -scrollYProgress.get() * distance.get())

  return (
    <div ref={ref} style={{ height }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.ul
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-6 px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {workImages.map((item, i) => (
            <li key={item.title}>
              <GalleryCard item={item} index={i} onOpen={onOpen} className="h-[62vh] w-[44vh]" />
            </li>
          ))}
        </motion.ul>
        <div className="mx-auto mt-10 h-0.5 w-48 overflow-hidden rounded-full bg-border">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-primary" />
        </div>
      </div>
    </div>
  )
}

function SwipeTrack({ onOpen }) {
  return (
    <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-10 pb-24 [scrollbar-width:none]">
      {workImages.map((item, i) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: i * 0.08 }}
          className="snap-center"
        >
          <GalleryCard item={item} index={i} onOpen={onOpen} className="aspect-[3/4] w-[75vw] max-w-xs" />
        </motion.li>
      ))}
    </ul>
  )
}

function GalleryCard({ item, index, onOpen, className }) {
  return (
    <motion.button
      type="button"
      layoutId={`work-${index}`}
      onClick={() => onOpen({ ...item, index })}
      data-cursor-text="View"
      aria-label={`Open ${item.title}`}
      whileTap={{ scale: 0.97 }}
      style={{ borderRadius: 24 }}
      className={cn('group relative block shrink-0 overflow-hidden text-left', className)}
    >
      <div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
        <Placeholder src={item.src} alt={item.title} gradient={item.gradient} label={item.title} />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-5 text-white">
        <p className="text-xs tracking-[0.2em] text-white/70 uppercase">0{index + 1}</p>
        <p className="font-display text-xl font-semibold">{item.title}</p>
        <p className="max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">
          {item.caption}
        </p>
      </div>
    </motion.button>
  )
}

function Lightbox({ item, onClose }) {
  useModal(Boolean(item), onClose)

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />
          <motion.div
            layoutId={`work-${item.index}`}
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            style={{ borderRadius: 24 }}
            transition={spring}
            className="relative aspect-[3/4] w-full max-w-md overflow-hidden sm:aspect-[4/3] sm:max-w-3xl"
          >
            <Placeholder src={item.src} alt={item.title} gradient={item.gradient} label={item.title} />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-6 text-white sm:p-8"
            >
              <p className="font-display text-2xl font-bold sm:text-3xl">{item.title}</p>
              <p className="mt-1 text-white/80">{item.caption}</p>
            </motion.div>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close image"
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
            >
              <X className="size-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}