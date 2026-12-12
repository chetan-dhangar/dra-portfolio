import { motion } from 'motion/react'
import { cn, easeOutExpo, spring } from '@/lib/utils'

const viewport = { once: true, margin: '-80px' }

// Eyebrow + title whose words rise out of a mask when scrolled into view.
export default function SectionHeading({ eyebrow, title, description, align = 'left', className }) {
  const words = title.split(' ')
  return (
    <div className={cn('mb-12 max-w-3xl sm:mb-16', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase sm:text-sm"
        >
          <span aria-hidden="true" className="h-px w-8 bg-primary" />
          {eyebrow}
        </motion.p>
      )}
      <h2 aria-label={title} className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {words.map((word, i) => (
          <span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', rotate: 6 }}
              whileInView={{ y: '0%', rotate: 0 }}
              viewport={viewport}
              transition={{ ...spring, delay: i * 0.06 }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.2 }}
          className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}