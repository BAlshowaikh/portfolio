/*
  App.tsx
  Root component. Renders the persistent chrome (background, navbar, intro)
  plus every content section, in nav order.
*/
import { lazy, Suspense, useState } from 'react'
import { DotGridBackground } from '@/components/layout/DotGridBackground'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgressBar } from '@/components/layout/ScrollProgressBar'
import { Hero } from '@/components/sections/Hero'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { TechStack } from '@/components/sections/TechStack'
import { Education } from '@/components/sections/Education'
import { Contact } from '@/components/sections/Contact'

// Lazy-loaded so the three.js/r3f bundle it pulls in is only downloaded by
// visitors who actually see the intro, not by every repeat visit.
const LoadingIntro = lazy(() =>
  import('@/components/intro/LoadingIntro').then((mod) => ({ default: mod.LoadingIntro })),
)

const INTRO_SESSION_KEY = 'portfolio-intro-shown'

// Suspense fallback shown while the LoadingIntro chunk downloads. Matches its
// fixed full-screen overlay and fixed light background (see LoadingIntro.tsx)
// so there's no gap where the page content underneath is visible before the
// real intro mounts.
function IntroFallback() {
  return <div className="fixed inset-0 z-[100]" style={{ backgroundColor: '#faf9fd' }} />
}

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
      <Education />
      <Contact />

      {showIntro && (
        <Suspense fallback={<IntroFallback />}>
          <LoadingIntro onFinish={handleIntroFinish} />
        </Suspense>
      )}
    </main>
  )
}

export default App
