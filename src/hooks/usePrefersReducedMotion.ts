/*
  usePrefersReducedMotion.ts
  Tracks the OS-level `prefers-reduced-motion` setting so animated
  components (DotGridBackground, later the intro/scroll reveals) can fall
  back to a static or reduced-motion presentation.
*/
import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(
    () => window.matchMedia(QUERY).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(QUERY)
    const onChange = () => setPrefersReduced(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return prefersReduced
}
