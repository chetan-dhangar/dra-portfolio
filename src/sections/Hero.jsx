import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Aurora from '@/components/ui/Aurora'
import Button from '@/components/ui/Button'
import Magnetic from '@/components/ui/Magnetic'
import SocialIcon from '@/components/ui/SocialIcon'
import TiltCard from '@/components/ui/TiltCard'
import { profile, socials } from '@/data/profile'
import { useIntro } from '@/hooks/context'
import { useSectionNav } from '@/hooks/useSectionNav'
import { cn, easeOutExpo, spring } from '@/lib/utils'

export default function Hero() {
  const show = useIntro()
  const go = useSectionNav()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const fullName = `${profile.firstName} ${profile.lastName}`

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: show ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
    transition: { duration: 0.9, ease: easeOutExpo, delay },
  })

  return (
    <section id="home" ref={ref} className="noise relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-20">
      <Aurora />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16"
      >
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            {...fadeUp(0.1)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-sm backdrop-blur"
          >
            <motion.span
              aria-hidden="true"
              animate={{ rotate: [0, 18, -8, 18, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.5 }}
              className="inline-block origin-[70%_70%]"
            >
              👋
            </motion.span>
            Hi, I&apos;m
          </motion.p>

          <h1
            aria-label={fullName}
            className="font-display text-[clamp(3.25rem,15vw,7.5rem)] leading-[0.9] font-bold tracking-tight"
          >
            <SplitLetters text={profile.firstName} show={show} delay={0.2} />
            <br />
            <SplitLetters
              text={profile.lastName}
              show={show}
              delay={0.45}
              className="text-transparent [-webkit-text-stroke:2px_var(--foreground)]"
            />
          </h1>

          <motion.p {...fadeUp(0.8)} className="mt-6 text-xl font-medium sm:text-2xl">
            <span className="sr-only">{profile.roles[0]}</span>
            <span aria-hidden="true">
              I&apos;m a <RotatingText words={profile.roles} />
            </span>
          </motion.p>

          <motion.p {...fadeUp(0.95)} className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground lg:mx-0">
            {profile.tagline}
          </motion.p>

          <motion.div {...fadeUp(1.1)} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Magnetic>
              <Button onClick={() => go('blog')} data-cursor-text="Read">
                Read my blog
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="outline" onClick={() => go('contact')}>
                Get in touch
              </Button>
            </Magnetic>
          </motion.div>

          <motion.ul {...fadeUp(1.25)} className="mt-8 flex items-center justify-center gap-2 lg:justify-start">
            {socials.map((s) => (
              <li key={s.id}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -4, rotate: -8 }}
                  whileTap={{ scale: 0.9 }}
                  transition={spring}
                  className="grid size-10 place-items-center rounded-full border bg-background/50 text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
                >
                  <SocialIcon id={s.id} className="size-4" />
                </motion.a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div style={{ scale: photoScale }} className="order-1 mx-auto w-56 sm:w-64 lg:order-2 lg:w-full lg:max-w-sm">
          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={show ? { opacity: 0.7 } : undefined}
              transition={{ duration: 1.5, delay: 0.4 }}
              className="absolute -inset-4 animate-spin-slow rounded-[2.75rem] bg-[conic-gradient(from_0deg,var(--primary),var(--accent-2),var(--accent),var(--primary))] blur-2xl"
            />
            <TiltCard className="rounded-[2rem]">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0% round 2rem)' }}
                animate={show ? { clipPath: 'inset(0% 0% 0% 0% round 2rem)' } : undefined}
                transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.25 }}
                className="overflow-hidden rounded-[2rem] border border-white/10"
              >
                <motion.img
                  src={profile.photo}
                  alt={`Portrait of ${fullName}`}
                  initial={{ scale: 1.4 }}
                  animate={show ? { scale: 1 } : undefined}
                  transition={{ duration: 1.6, ease: easeOutExpo, delay: 0.25 }}
                  className="aspect-[4/5] w-full object-cover"
                />
              </motion.div>
              <FloatingBadge show={show} delay={1.3} className="top-8 -left-6 sm:-left-10">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" /> {profile.location}
              </FloatingBadge>
              <FloatingBadge show={show} delay={1.5} className="-right-4 bottom-10 sm:-right-8">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {profile.roles[0]}
              </FloatingBadge>
            </TiltCard>
          </div>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => go('about')}
        aria-label="Scroll to the about section"
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : undefined}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:flex"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border-2 border-current pt-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="size-1.5 rounded-full bg-current"
          />
        </span>
        Scroll
      </motion.button>
    </section>
  )
}

function SplitLetters({ text, show, delay = 0, className }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex', className)}>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em]">
          <motion.span
            className="inline-block"
            initial={{ y: '115%', rotate: 10 }}
            animate={show ? { y: '0%', rotate: 0 } : undefined}
            transition={{ ...spring, delay: delay + i * 0.045 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function RotatingText({ words }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <motion.span layout className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={spring}
          className="text-gradient inline-block font-semibold whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  )
}

function FloatingBadge({ show, delay, className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={show ? { opacity: 1, scale: 1, y: [0, -8, 0] } : undefined}
      transition={{
        default: { ...spring, delay },
        y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      style={{ z: 60 }}
      className={cn(
        'absolute flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-xl backdrop-blur-md sm:text-sm',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}