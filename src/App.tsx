/*
  App.tsx
  Root component. Renders the persistent chrome (background, navbar, intro)
  plus one <section> per nav item. Hero is now the real component; the rest
  are still placeholders — each gets swapped in one at a time per PLAN.md
  step 5, without needing to touch Navbar again since the ids stay the same.
*/
import { lazy, Suspense, useState } from 'react'
import { DotGridBackground } from '@/components/layout/DotGridBackground'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgressBar } from '@/components/layout/ScrollProgressBar'
import { Hero } from '@/components/sections/Hero'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { TechStack } from '@/components/sections/TechStack'

// Lazy-loaded so the three.js/r3f bundle it pulls in is only downloaded by
// visitors who actually see the intro, not by every repeat visit.
const LoadingIntro = lazy(() =>
  import('@/components/intro/LoadingIntro').then((mod) => ({ default: mod.LoadingIntro })),
)

const INTRO_SESSION_KEY = 'portfolio-intro-shown'

// Temporary — mirrors Navbar's NAV_ITEMS just closely enough to give the
// navbar something to link to and scrollspy. Deleted as real sections land.
const PLACEHOLDER_SECTIONS = [
  { id: 'education', title: 'Education' },
  { id: 'contact', title: 'Contact' },
]

function App() {
  // Initializer runs synchronously on first render, before paint — so the
  // intro either is or isn't part of the very first frame, no flash either way.
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem(INTRO_SESSION_KEY))

  function handleIntroFinish() {
    sessionStorage.setItem(INTRO_SESSION_KEY, '1')
    setShowIntro(false)
  }

  // min-w-0 overrides the flex-item default of min-width:auto (main is a
  // flex child of #root) — without it, wide content like Projects' card row
  // would stretch the whole page horizontally instead of overflowing and
  // scrolling inside its own container.
  return (
    <main className="relative min-w-0 text-fg">
      <DotGridBackground />
      <ScrollProgressBar />
      <Navbar />

      <Hero />
      <Experience />
      <Projects />
      <TechStack />

      {PLACEHOLDER_SECTIONS.map(({ id, title }) => (
        <section
          key={id}
          id={id}
          className="flex min-h-svh flex-col items-center justify-center gap-2 px-6 text-center"
        >
          <p className="font-mono text-sm tracking-wide text-accent">#{id}</p>
          <h1 className="font-display text-4xl font-medium md:text-5xl">{title}</h1>
          <p className="text-fg-muted">Placeholder — real section built in step 5.</p>
        </section>
      ))}

      {showIntro && (
        <Suspense fallback={null}>
          <LoadingIntro onFinish={handleIntroFinish} />
        </Suspense>
      )}
    </main>
  )
}

export default App
