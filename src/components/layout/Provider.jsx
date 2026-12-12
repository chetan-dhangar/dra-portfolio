import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { LenisContext, ThemeContext } from '@/hooks/context'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  )

  const toggle = useCallback(
    (event) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const root = document.documentElement

      const apply = () => {
        flushSync(() => setTheme(next))
        root.classList.toggle('dark', next === 'dark')
        try {
          localStorage.setItem('theme', next)
        } catch {
          // Storage can be unavailable in private mode; the theme still applies.
        }
      }

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || reduce) {
        apply()
        return
      }

      // Keyboard triggered clicks report 0,0, so reveal from the centre instead.
      const fromPointer = event && event.detail > 0
      const x = fromPointer ? event.clientX : window.innerWidth / 2
      const y = fromPointer ? event.clientY : window.innerHeight / 2
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      root.classList.add('theme-transition')
      const transition = document.startViewTransition(apply)
      transition.ready.then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 700,
            easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      })
      transition.finished.finally(() => root.classList.remove('theme-transition'))
    },
    [theme]
  )

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle])
  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const value = useMemo(
    () => ({
      scrollTo: (target, options) => {
        const lenis = lenisRef.current
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.4, force: true, ...options })
          return
        }
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'smooth' })
        } else {
          const el = typeof target === 'string' ? document.querySelector(target) : target
          el?.scrollIntoView({ behavior: 'smooth' })
        }
      },
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    []
  )

  return <LenisContext value={value}>{children}</LenisContext>
}