/*
  LoadingIntro.tsx
  Full-screen 3D loading overlay, shown once per browser tab session (see
  App.tsx for the sessionStorage gate + lazy-loading). Ticks a progress
  counter, spins a wireframe icosahedron via react-three-fiber with a
  scrolling title ticker behind it, then fades out to reveal the site.
  Click "Skip" to jump straight to the fade-out. Falls back to a plain,
  unanimated fade under prefers-reduced-motion — no canvas, no counter, no
  scrolling ticker, since those are exactly the kind of motion that
  setting exists to opt out of.
*/
import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import type { Mesh } from 'three'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const LOAD_DURATION_MS = 6000
const EXIT_DURATION_S = 0.6
const TITLES = ['Full-Stack Developer', 'AI Enthusiast', 'Backend Specialist']
const TICKER_TEXT = TITLES.join('   •   ') + '   •   '

// The intro is always light-themed, independent of the site's dark/light
// toggle (deliberate design choice) — so its colors are fixed here rather
// than read from the theme CSS variables the rest of the app uses.
const INTRO_BG = '#faf9fd'
const INTRO_FG_MUTED = '#615e6c'
const INTRO_ACCENT = '#9333ea'

// The 3D centerpiece: a wireframe icosahedron that spins continuously.
function SpinningShape() {
  const meshRef = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += delta * 0.35
    meshRef.current.rotation.x += delta * 0.18
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.4, 1]} />
      {/* meshBasicMaterial ignores scene lighting, so no <light> needed and the color stays exact */}
      <meshBasicMaterial color={INTRO_ACCENT} wireframe />
    </mesh>
  )
}

interface LoadingIntroProps {
  onFinish: () => void
}

export function LoadingIntro({ onFinish }: LoadingIntroProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  // Reduced motion: no counter, no 3D, no scrolling ticker — just a short hold, then fade.
  useEffect(() => {
    if (!prefersReducedMotion) return
    const timeout = setTimeout(() => setIsExiting(true), 400)
    return () => clearTimeout(timeout)
  }, [prefersReducedMotion])

  // Ticks progress 0-100 over LOAD_DURATION_MS, then starts the exit fade.
  useEffect(() => {
    if (prefersReducedMotion) return
    const start = performance.now()
    let frameId: number

    function tick(now: number) {
      const next = Math.min(100, ((now - start) / LOAD_DURATION_MS) * 100)
      setProgress(next)
      if (next < 100) {
        frameId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setIsExiting(true), 200) // brief hold at 100% before fading
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [prefersReducedMotion])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ backgroundColor: INTRO_BG }}
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: EXIT_DURATION_S, ease: 'easeInOut' }}
      // Fires on mount too (no-op, opacity already 1) as well as on the real
      // exit — the isExiting check is what keeps onFinish from firing early.
      onAnimationComplete={() => {
        if (isExiting) onFinish()
      }}
    >
      <button
        type="button"
        onClick={() => setIsExiting(true)}
        style={{ color: INTRO_FG_MUTED }}
        className="absolute top-6 right-6 font-mono text-xs tracking-wide hover:opacity-70"
      >
        Skip
      </button>

      {prefersReducedMotion ? (
        <p style={{ color: INTRO_FG_MUTED }} className="font-mono text-sm tracking-widest uppercase">
          {TITLES.join('  •  ')}
        </p>
      ) : (
        <>
          {/* Full viewport-width ticker band, vertically centered behind the
              diamond — not clipped to its square, so it reads as a large
              backdrop element rather than a small strip inside the shape. */}
          <div className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 overflow-hidden">
            <div
              className="flex w-max animate-[intro-ticker_16s_linear_infinite] font-mono text-3xl font-medium tracking-widest whitespace-nowrap uppercase md:text-5xl"
              style={{ color: INTRO_FG_MUTED }}
            >
              <span className="pr-10">{TICKER_TEXT}</span>
              <span className="pr-10">{TICKER_TEXT}</span>
            </div>
          </div>

          <div className="size-48 md:size-64">
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
              <SpinningShape />
            </Canvas>
          </div>
          <p style={{ color: INTRO_FG_MUTED }} className="mt-4 font-mono text-sm tracking-widest">
            {Math.round(progress)}%
          </p>
        </>
      )}
    </motion.div>
  )
}
