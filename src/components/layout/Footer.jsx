import { motion } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import SocialIcon from '@/components/ui/SocialIcon'
import { navItems } from '@/data/nav'
import { profile, socials } from '@/data/profile'
import { useLenis } from '@/hooks/context'
import { useSectionNav } from '@/hooks/useSectionNav'
import { spring } from '@/lib/utils'

const YEAR = new Date().getFullYear()

export default function Footer({ onOpenPalette }) {
  const go = useSectionNav()
  const { scrollTo } = useLenis()
  const bigName = `${profile.firstName}${profile.lastName}`.toLowerCase()

  return (
    <footer className="relative overflow-hidden border-t px-5 pt-16 pb-8 sn:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-2xl font-semibold tracking-tight">Thanks for scrolling this far.</p>
            <p className="mt-2 text-muted-foreground">{profile.availability}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <SocialIcon id={s.id} className="size-4" /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Magnetic>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Back to top"
            className="grid size-14 place-items-center rounded-full border transition-colors hover:bg-foreground hover:text-background"
          >
            <ArrowUp className="size-5" />
          </button>
        </Magnetic>
      </div>

      <p aria-hidden="true" className="mt-16 flex justify-center font-display text-[17vw] leading-[0.8] font-bold tracking-tighter select-none lg:text-[12rem]">
        {Array.from(bigName).map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block overflow-hidden pb-[0.05em]"
            initial={{ y: '100%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: i * 0.04 }}
          >
            {ch}
          </motion.span>
        ))}
      </p>

      <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {YEAR} {profile.firstName} {profile.lastName}. Built by dev.
        </p>
        <button
          type="button"
          onClick={onOpenPalette}
          className="text-left transition-colors hover:text-foreground"
        >
          Press <kbd className="rounded border bg-muted px-1">⌘K</kbd> to jump anywhere
        </button>
      </div>
    </footer>
  )
}