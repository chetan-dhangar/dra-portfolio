import { motion } from 'motion/react'
import Counter from '@/components/ui/Counter'
import Marquee from '@/components/ui/Marquee'
import ScrollTextReveal from '@/components/ui/ScrollTextReveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { hobbies, profile, skills, stats } from '@/data/profile'
import { cn, easeOutExpo, softSpring } from '@/lib/utils'

const half = Math.ceil(skills.length / 2)

const emojiVariants = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: [0, -14, 12, -6, 0], scale: 1.25, transition: { duration: 0.6 } },
}

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About me" title="A little about who I am" />

      <ScrollTextReveal
        text={profile.bio}
        className="font-display text-2xl leading-snug font-medium tracking-tight sm:text-4xl lg:text-5xl"
      />

      <dl className="mt-16 grid grid-cols-3 gap-3 sm:gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: i * 0.1 }}
            className="flex flex-col-reverse rounded-3xl border bg-card/50 p-4 text-center backdrop-blur sm:p-8"
          >
            <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
            <dd className="text-gradient font-display text-4xl font-bold sm:text-6xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
          </motion.div>
        ))}
      </dl>

      <h3 className="mt-24 mb-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        Life outside the clinic
      </h3>
      <ul className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-4 sm:gap-4">
        {hobbies.map((hobby, i) => (
          <motion.li
            key={hobby.title}
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ ...softSpring, delay: (i % 4) * 0.08 }}
            className={hobby.span}
          >
            <SpotlightCard initial="rest" whileHover="hover" animate="rest" className="h-full p-5 sm:p-6">
              <div className={cn('flex h-full flex-col justify-between', i === 0 && 'sm:justify-end sm:gap-4')}>
                <motion.span
                  variants={emojiVariants}
                  aria-hidden="true"
                  className={cn('inline-block w-fit text-3xl', i === 0 && 'text-5xl sm:text-7xl')}
                >
                  {hobby.emoji}
                </motion.span>
                <div>
                  <p className={cn('font-display font-semibold', i === 0 ? 'text-2xl sm:text-3xl' : 'text-lg')}>
                    {hobby.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{hobby.text}</p>
                </div>
              </div>
            </SpotlightCard>
          </motion.li>
        ))}
      </ul>

      <h3 className="mt-24 mb-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Areas of practice</h3>
      <div className="-mx-5 space-y-4 sm:-mx-8" aria-label={`Skills: ${skills.join(', ')}`} role="group">
        <Marquee duration={35}>
          {skills.slice(0, half).map((skill) => (
            <SkillPill key={skill} label={skill} />
          ))}
        </Marquee>
        <Marquee duration={40} reverse>
          {skills.slice(half).map((skill) => (
            <SkillPill key={skill} label={skill} />
          ))}
        </Marquee>
      </div>
    </Section>
  )
}

function SkillPill({ label }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-2.5 rounded-full border bg-card px-5 py-3 font-medium whitespace-nowrap shadow-sm sm:text-lg"
    >
      <span className="size-2 rounded-full bg-linear-to-br from-primary to-accent-2" />
      {label}
    </span>
  )
}