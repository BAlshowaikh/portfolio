/*
  useScrollProgress.ts
  Tracks how far down the page the user has scrolled, as a 0-1 fraction.
  Drives the thin progress bar at the top of the Navbar.
*/
import { useEffect, useState } from 'react'

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
    }

    handleScroll() // set the initial value on mount, don't wait for the first scroll event
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}
