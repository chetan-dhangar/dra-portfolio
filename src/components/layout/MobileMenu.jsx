import { AnimatePresence, motion } from 'motion/react'
import SocialIcon from '@/components/ui/SocialIcon'
import { navItems } from '@/data/nav'
import { socials } from '@/data/profile'
import { useModal } from '@/hooks/useModal'
import { useSectionNav } from '@/hooks/useSectionNav'
import { easeOutExpo } from '@/lib/utils'

const origin = 'calc(100% - 1.5rem) 1.5rem'

export default function MobileMenu({ open, onClose }) {
  const go = useSectionNav()
  useModal(open, onClose)

  const select = (id) => {
    onClose()
    // Wait for the menu to start closing and scrolling to unlock.
    setTimeout(() => go(id), 350)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-6 pt-28 pb-10 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {navItems.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => select(item.id)}
                    initial={{ y: '100%', rotate: 4 }}
                    animate={{ y: '0%', rotate: 0 }}
                    exit={{ y: '100%', transition: { duration: 0.2 } }}
                    transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.15 + i * 0.05 }}
                    className="group flex w-full items-baseline gap-4 py-1 text-left font-display text-4xl font-bold tracking-tight sm:text-5xl"
                  >
                    <span className="text-sm font-medium text-muted-foreground tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="transition-colors group-hover:text-primary">{item.label}</span>
                  </motion.button>
                </li>
              ))}
            </ul>
          </nav>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex gap-3"
          >
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-12 place-items-center rounded-full border transition-colors hover:bg-muted"
                >
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  )
}