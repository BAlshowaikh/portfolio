/*
  Navbar.tsx
  Fixed floating pill navbar: icon+label link per section, a sliding
  highlight behind whichever link is active, and the theme toggle. The
  scroll-progress bar lives in its own ScrollProgressBar component (see
  that file for why) and is mounted separately in App.tsx.
*/
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiBriefcase, FiCode, FiLayers, FiBookOpen, FiMail } from 'react-icons/fi'
import { useActiveSection } from '@/hooks/useActiveSection'
import { ThemeToggle } from '@/components/common/ThemeToggle'

// How long a manual click-navigation is allowed to "own" the active
// highlight before control reverts to the scrollspy regardless — a safety
// net for browsers where the scrollend event below doesn't fire.
const MANUAL_OVERRIDE_TIMEOUT_MS = 800

// Module-level constants so the array reference is stable across renders
// (useActiveSection re-subscribes its IntersectionObserver whenever the
// sectionIds array it's given changes identity).
const NAV_ITEMS = [
  { id: 'hero', label: 'About', icon: FiUser },
  { id: 'experience', label: 'Experience', icon: FiBriefcase },
  { id: 'projects', label: 'Projects', icon: FiCode },
  { id: 'tech-stack', label: 'Tech Stack', icon: FiLayers },
  { id: 'education', label: 'Education', icon: FiBookOpen },
  { id: 'contact', label: 'Contact', icon: FiMail },
] as const

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

interface IndicatorRect {
  x: number
  y: number
  width: number
  height: number
}

export function Navbar() {
  const observedId = useActiveSection(SECTION_IDS)

  // While a click-triggered scroll is in flight, the IntersectionObserver
  // fires for every section it passes through, not just the destination —
  // manualId overrides that so the highlight jumps straight to the clicked
  // link instead of stepping through everything in between.
  const [manualId, setManualId] = useState<string | null>(null)
  const activeId = manualId ?? observedId

  useEffect(() => {
    if (!manualId) return
    const timeout = setTimeout(() => setManualId(null), MANUAL_OVERRIDE_TIMEOUT_MS)
    function releaseOverride() {
      clearTimeout(timeout)
      setManualId(null)
    }
    window.addEventListener('scrollend', releaseOverride)
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('scrollend', releaseOverride)
    }
  }, [manualId])

  // Indicator position/size is measured from the active link's real DOM
  // rect rather than left to Framer Motion's automatic layoutId matching —
  // more predictable, and avoids re-measuring glitches when other parts of
  // the page (e.g. the scroll-progress bar) are re-rendering frequently.
  const containerRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<Partial<Record<string, HTMLAnchorElement>>>({})
  const [indicator, setIndicator] = useState<IndicatorRect | null>(null)

  useLayoutEffect(() => {
    function updateIndicator() {
      const container = containerRef.current
      const activeLink = activeId ? linkRefs.current[activeId] : undefined
      if (!container || !activeLink) return

      const containerRect = container.getBoundingClientRect()
      const linkRect = activeLink.getBoundingClientRect()
      setIndicator({
        x: linkRect.left - containerRect.left,
        y: linkRect.top - containerRect.top,
        width: linkRect.width,
        height: linkRect.height,
      })
    }

    updateIndicator()
    // Link widths change at the md breakpoint (labels show/hide), so the
    // indicator needs to re-measure on resize too, not just on activeId change.
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeId])

  return (
    <nav className="fixed top-4 left-1/2 z-50 -translate-x-1/2">
      <div
        ref={containerRef}
        className="relative flex items-center gap-1 rounded-full border border-border bg-bg-elevated/80 p-1.5 shadow-lg backdrop-blur-md"
      >
        {indicator && (
          <motion.span
            className="absolute top-0 left-0 -z-10 rounded-full bg-accent/10"
            initial={false}
            animate={{ x: indicator.x, y: indicator.y, width: indicator.width, height: indicator.height }}
            transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.7 }}
          />
        )}

        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id
          return (
            <a
              key={id}
              ref={(el) => {
                linkRefs.current[id] = el ?? undefined
              }}
              href={`#${id}`}
              onClick={() => setManualId(id)}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? 'text-accent' : 'text-fg-muted hover:text-fg'
              }`}
            >
              <Icon className="size-4 shrink-0" />
              <span className="hidden whitespace-nowrap md:inline">{label}</span>
            </a>
          )
        })}
        <div className="ml-1 border-l border-border pl-1.5">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
