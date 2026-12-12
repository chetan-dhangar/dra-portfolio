import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeader'
import { education } from '@/data/profile'
import { cn, easeOutExpo } from '@/lib/utils'

// Sticky cards that stack; each one shrinks back as the next slides over it.
export default function Education() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const total = education.length

  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="Where I trained"
        description="From classical texts to clinical rotations, the places that shaped me as a doctor."
      />
      <div ref={ref} className="relative">
        {education.map((item, i) => (
          <EducationCard
            key={item.school}
            item={item}
            index={i}
            total={total}
            progress={scrollYProgress}
            range={[i / total, 1]}
            targetScale={1 - (total - 1 - i) * 0.06}
          />
        ))}
      </div>
    </Section>
  )
}

function EducationCard({ item, index, total, progress, range, targetScale }) {
  const scale = useTransform(progress, range, [1, targetScale])
  const brightness = useTransform(progress, range, [1, index === total - 1 ? 1 : 0.7])
  const filter = useTransform(brightness, (b) => `brightness(${b})`)

  return (
    <div className="sticky top-24 flex h-[75svh] items-start justify-center sm:top-28" style={{ paddingTop: index * 28 }}>
      <motion.article
        style={{ scale, filter }}
        className={cn(
          'noise relative w-full max-w-3xl origin-top overflow-hidden rounded-3xl bg-linear-to-br p-7 text-white shadow-2xl sm:p-12',
          item.color,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-10 font-display text-[10rem] leading-none font-bold text-white/15 sm:text-[14rem]"
        >
          {index + 1}
        </span>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: easeOutExpo }}
          className="relative"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur">
              {item.period}
            </p>
            <motion.span
              aria-hidden="true"
              initial={{ rotate: -30, scale: 0 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.3 }}
              className="text-4xl sm:text-5xl"
            >
              🎓
            </motion.span>
          </div>
          <h3 className="mt-8 font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{item.school}</h3>
          <p className="mt-2 text-lg font-medium text-white/90 sm:text-xl">{item.degree}</p>
          <p className="mt-6 max-w-lg text-pretty text-white/80">{item.detail}</p>
        </motion.div>
      </motion.article>
    </div>
  )
}