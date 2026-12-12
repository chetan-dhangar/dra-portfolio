import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeader'
import SocialIcon from '@/components/ui/SocialIcon'
import StoryViewer from '@/sections/StoryViewer'
import { highlights, instagramProfile } from '@/data/highlight'
import { cn, softSpring, spring } from '@/lib/utils'

export default function Highlights() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <Section id="highlights">
      <SectionHeading
        eyebrow="Instagram"
        title="Highlights from my stories"
        description="Tap a bubble to watch. Swipe down or press Esc to close."
        align="center"
      />

      <ul className="-mx-5 flex gap-5 overflow-x-auto px-5 py-2 pb-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-10 sm:overflow-visible">
        {highlights.map((h, i) => (
          <motion.li
            key={h.id}
            initial={{ opacity: 0, scale: 0.4, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ ...softSpring, delay: i * 0.08 }}
            className="shrink-0"
          >
            <motion.button
              type="button"
              onClick={() => setOpenIndex(i)}
              whileHover={{ scale: 1.07, y: -4 }}
              whileTap={{ scale: 0.92 }}
              transition={spring}
              data-cursor-text="Watch"
              aria-label={`Open the ${h.title} highlight`}
              className="group flex flex-col items-center gap-3"
            >
              <span className="relative grid size-20 place-items-center sm:size-28">
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className={cn('absolute inset-0 rounded-full bg-linear-to-tr', h.gradient)}
                />
                <span className="absolute inset-[3px] rounded-full bg-background" />
                <span className="relative grid size-[calc(100%-12px)] place-items-center rounded-full bg-muted text-3xl transition-transform duration-500 group-hover:scale-95 sm:text-4xl">
                  <span aria-hidden="true">{h.emoji}</span>
                </span>
              </span>
              <span className="text-sm font-medium">{h.title}</span>
            </motion.button>
          </motion.li>
        ))}
      </ul>

      <div className="mt-6 flex justify-center">
        <Button as="a" href={instagramProfile.url} target="_blank" rel="noopener noreferrer" variant="outline">
          <SocialIcon id="instagram" className="size-4" />
          Follow {instagramProfile.handle}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Button>
      </div>

      <StoryViewer index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
    </Section>
  )
}