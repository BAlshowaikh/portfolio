/*
  useActiveSection.ts
  Scrollspy: watches a set of section elements (by id) and reports which
  one currently counts as "active", for highlighting the matching Navbar
  link. Uses IntersectionObserver with a thin trigger band near vertical
  center instead of a scroll listener, so the browser does the position
  math instead of us re-computing it on every scroll event.
*/
import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    // rootMargin shrinks the "viewport" IntersectionObserver checks against
    // to a thin horizontal band just above center — a section counts as
    // active once it crosses that band, not just whenever any part of it
    // is on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting)
        if (intersecting.length > 0) {
          setActiveId(intersecting[0].target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
