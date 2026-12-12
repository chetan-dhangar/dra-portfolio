import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import CommandPalette from '@/components/layout/CommandPalette'
import Cursor from '@/components/layout/Cursor'
import Footer from '@/components/layout/Footer'
import Loader from '@/components/layout/Loader'
import Navbar from '@/components/layout/Navbar'
import { SmoothScroll, ThemeProvider } from '@/components/layout/Provider'
import { IntroContext } from '@/hooks/context'

const INTRO_KEY = 'intro-seen'

function shouldShowIntro(pathname) {
  if (pathname !== '/') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return true
  }
}

export default function RootLayout() {
  const { pathname } = useLocation()
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro(pathname))
  const [introDone, setIntroDone] = useState(() => !showIntro)
  const [paletteOpen, setPaletteOpen] = useState(false)

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Ignore: the intro will simply play again next visit.
    }
    setShowIntro(false)
    setIntroDone(true)
  }, [])

  const openPalette = useCallback(() => setPaletteOpen(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScroll>
          <IntroContext value={introDone}>
            <a
              href="#main"
              className="fixed top-3 left-3 z-[200] -translate-y-20 rounded-full bg-foreground px-4 py-2 text-sm text-background transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <AnimatePresence>
              {showIntro && <Loader key="loader" onDone={finishIntro} />}
            </AnimatePresence>
            <Cursor />
            <Navbar onOpenPalette={openPalette} />
            <main id="main">
              <Outlet />
            </main>
            <Footer onOpenPalette={openPalette} />
            <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
            <ScrollRestoration />
          </IntroContext>
        </SmoothScroll>
      </ThemeProvider>
    </MotionConfig>
  )
}