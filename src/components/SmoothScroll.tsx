import { useEffect, useRef, ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

interface SmoothScrollProps {
  children: ReactNode
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const rafRef = useRef<number>(0)
  const location = useLocation()

  useEffect(() => {
    // Destroy previous instance
    if (lenisRef.current) {
      lenisRef.current.destroy()
      cancelAnimationFrame(rafRef.current)
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      smoothWheel: true,
    })

    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }

    rafRef.current = requestAnimationFrame(raf)

    // Scroll to top on mount
    lenis.scrollTo(0, { immediate: true })

    return () => {
      lenis.destroy()
      cancelAnimationFrame(rafRef.current)
    }
  }, [location.pathname])

  return <>{children}</>
}
