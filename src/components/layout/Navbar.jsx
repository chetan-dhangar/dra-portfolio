import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import MobileMenu from '@/components/layout/MobileMenu'
import ThemeToggle from '@/components/layout/ThemeToggle'
import { navItems } from '@/data/nav'
import { profile } from '@/data/profile'
import { useSectionNav } from '@/hooks/useSectionNav'
import { cn, spring } from '@/lib/utils'

export default function Navbar({ onOpenPalette }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const go = useSectionNav()

  // Hide while scrolling down, reveal on any upward scroll.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious()
    setHidden(y > previous && y > 200)
    setScrolled(y > 24)
  })

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen ? -120 : 0 }}
        transition={spring}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
          aria-label="Main"
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between rounded-full border py-2 pr-2 pl-2 transition-[background-color,border-color,box-shadow] duration-500 sm:pl-5',
            scrolled || menuOpen
              ? 'border-border bg-background/70 shadow-lg shadow-black/5 backdrop-blur-xl'
              : 'border-transparent'
          )}
        >
          <Link
            to="/"
            className="group flex items-center gap-2.5"
            aria-label={`${profile.firstName} ${profile.lastName}, home`}
          >
            <motion.span
              whileHover={{ rotate: -12, scale: 1.08 }}
              transition={spring}
              className="grid size-9 place-items-center rounded-full bg-linear-to-br from-primary via-accent-2 to-accent font-display text-sm font-bold text-white"
            >
              {profile.initials}
            </motion.span>
            <span className="hidden font-display font-semibold tracking-tight sm:inline">
              {profile.firstName} {profile.lastName}
            </span>
          </Link>

          <ul
            className="hidden items-center lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {navItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  onMouseEnter={() => setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  className="relative px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <AnimatePresence>
                    {hovered === item.id && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-full bg-muted"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={spring}
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command menu"
              className="flex h-10 items-center gap-2 rounded-full border bg-background/50 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Search className="size-4" />
              <kbd className="hidden rounded-md border bg-muted px-1.5 font-sans text-xs sm:inline">⌘K</kbd>
            </button>
            <ThemeToggle />
            <MenuButton open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

function MenuButton({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="relative grid size-10 place-items-center rounded-full bg-foreground text-background lg:hidden"
    >
      <motion.span
        aria-hidden="true"
        className="absolute h-0.5 w-4 rounded-full bg-current"
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
        transition={spring}
      />
      <motion.span
        aria-hidden="true"
        className="absolute h-0.5 w-4 rounded-full bg-current"
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
        transition={spring}
      />
    </button>
  )
}