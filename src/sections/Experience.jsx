import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { Check } from 'lucide-react'
import { useRef } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { experience } from '@/data/profile'
import { easeOutExpo, softSpring } from '@/lib/utils'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const headTop = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Where I practise"
        description="Hospitals and communities where I have learned to care for patients."
      />

      <div ref={ref} className="relative pl-8 sm:pl-14 md:mx-auto md:max-w-3xl">
        <div aria-hidden="true" className="absolute top-0 left-2 h-full w-px bg-border sm:left-4" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: progress }}
          className="absolute top-0 left-2 h-full w-0.5 origin-top -translate-x-1/4 bg-linear-to-b from-primary via-accent-2 to-accent sm:left-4"
        />
        <motion.div
          aria-hidden="true"
          style={{ top: headTop }}
          className="absolute left-2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_24px_6px_var(--primary)] sm:left-4"
        />

        <ol className="space-y-10 sm:space-y-14">
          {experience.map((job, i) => (
            <TimelineItem key={job.company} job={job} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  )
}

function TimelineItem({ job, index }) {
  return (
    <li className="relative">
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-35% 0px' }}
        transition={softSpring}
        className="absolute top-7 left-[-1.5rem] size-4 -translate-x-1/2 rounded-full border-4 border-background bg-foreground sm:left-[-2.5rem]"
      />
      <motion.div
        initial={{ opacity: 0, x: 60, rotate: 2 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: easeOutExpo, delay: index * 0.05 }}
      >
        <SpotlightCard className="p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{job.period}</p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{job.role}</h3>
          <p className="text-lg text-muted-foreground">{job.company}</p>
          <p className="mt-4 text-pretty">{job.summary}</p>
          <ul className="mt-4 space-y-2">
            {job.highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex gap-2.5 text-sm text-muted-foreground sm:text-base"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </motion.li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
            {job.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                {tag}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </motion.div>
    </li>
  )
}