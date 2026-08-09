/*
  TechStack.tsx
  Filterable icon grid modeled on aakarsh-devhq.vercel.app's Tech Stack
  section: pill filter buttons above a card grid, each card showing a
  brand icon + label with a visible accent border, switching category
  zoom-fades the old set out and the new set in (Framer Motion
  AnimatePresence, `popLayout` so the remaining cards reflow immediately
  instead of waiting for exiting ones to finish). The grid is a flex-wrap
  of fixed-width cards, not CSS grid — popLayout absolute-positions
  exiting elements using their "static position," which CSS Grid computes
  unreliably for absolutely-positioned items (a documented Framer Motion
  limitation), causing exits to jump instead of fading in place.

  Icons are fetched from skillicons.dev (real multi-color brand logos —
  something the site's own monochrome react-icons can't reproduce) and
  themed to match the site's own dark/light toggle. A handful of CV
  skills have no icon there (verified directly against the API, not
  guessed — see techStack.ts) and fall back to a local react-icons
  component instead.

  Hover uses the `[&:hover]:` arbitrary variant rather than the plain
  `hover:` one — this dev machine's Chrome reports `(hover: hover)` as
  false, which silently no-ops Tailwind's named hover variants (see the
  Projects card hover rework).
*/
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiSearch, FiX } from 'react-icons/fi'
import { CATEGORIES, techStack, type Category } from '@/data/techStack'
import { SectionHeading } from '@/components/common/SectionHeading'
import { useTheme } from '@/hooks/useTheme'
import { FADE_UP } from '@/lib/animation'

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [query, setQuery] = useState('')
  const { theme } = useTheme()

  const byCategory =
    activeCategory === 'All'
      ? [...techStack].sort((a, b) => a.name.localeCompare(b.name))
      : techStack.filter((item) => item.category === activeCategory)

  const normalizedQuery = query.trim().toLowerCase()
  const visibleItems = normalizedQuery
    ? byCategory.filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    : byCategory

  return (
    <section id="tech-stack" className="flex min-h-svh flex-col items-center justify-center gap-10 px-6 py-24">
      <SectionHeading lines={['Tech', 'Stack']} />

      <motion.div
        {...FADE_UP}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-wrap justify-center gap-3"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
              activeCategory === category
                ? 'bg-accent text-white'
                : 'border border-border bg-bg-elevated text-fg-muted [&:hover]:border-accent/60 [&:hover]:text-fg'
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      <motion.div
        {...FADE_UP}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        className="relative w-full max-w-3xl"
      >
        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tech stack..."
          aria-label="Search tech stack"
          className="w-full rounded-xl border border-border bg-bg-elevated py-3 pl-11 pr-10 text-sm outline-none transition-colors focus:border-accent"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-muted [&:hover]:text-fg"
          >
            <FiX />
          </button>
        )}
      </motion.div>

      <div className="relative flex min-h-24 w-full max-w-4xl flex-wrap items-start justify-center gap-4">
        {visibleItems.length === 0 && (
          <p className="text-sm text-fg-muted">No matching tech found.</p>
        )}
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item) => (
            <motion.div
              key={item.name}
              layout
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex w-28 shrink-0 flex-col items-center gap-3 rounded-xl border-2 border-accent/40 bg-bg-elevated px-4 py-6 transition-all duration-300 sm:w-32 [&:hover]:-translate-y-1 [&:hover]:border-accent [&:hover]:shadow-xl [&:hover]:shadow-accent/30"
            >
              {item.skillicon ? (
                <img
                  src={`https://skillicons.dev/icons?i=${item.skillicon}&theme=${theme}`}
                  alt={item.name}
                  className="size-10"
                  loading="lazy"
                />
              ) : (
                item.icon && <item.icon className="size-10 text-accent" />
              )}
              <span className="text-sm font-medium text-fg-muted">{item.name}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
