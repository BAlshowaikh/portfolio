/*
  ScrollProgressBar.tsx
  Thin bar across the top of the viewport showing scroll progress. Split
  out from Navbar into its own component on purpose: useScrollProgress's
  state updates on nearly every scroll frame, and keeping it separate means
  those re-renders stay isolated here instead of cascading through the
  navbar (and disrupting its sliding active-link indicator) on every tick.
*/
import { useScrollProgress } from '@/hooks/useScrollProgress'

export function ScrollProgressBar() {
  const progress = useScrollProgress()

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-0.5">
      <div className="h-full bg-accent" style={{ width: `${progress * 100}%` }} />
    </div>
  )
}
