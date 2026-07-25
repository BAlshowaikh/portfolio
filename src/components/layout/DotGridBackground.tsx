/*
  DotGridBackground.tsx
  Fixed canvas behind all page content: a dot grid that glows purple near
  the cursor (recolored version of akkila.dev's green hover effect).
  Colors come from CSS variables in index.css so it follows the theme.
*/
import { useEffect, useRef } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

// Tunables for the grid/glow effect.
const SPACING = 36 // px between dots
const BASE_RADIUS = 1.2 // resting dot size
const MAX_RADIUS = 2.8 // size right under the cursor
const INFLUENCE_RADIUS = 160 // px reach of the glow
const MAX_GLOW_BLUR = 14

// Canvas can't read var(--x) directly, so resolve theme colors to real strings.
function readCssColor(variable: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim()
}

export function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let dots: { x: number; y: number }[] = []
    // Re-read once per effect run (theme change), not per frame.
    const dotColor = readCssColor('--dot-color')
    const accentColor = readCssColor('--color-accent')

    // Lays out the grid to fill the viewport, offset half a spacing so dots don't hug the edge.
    function layoutDots() {
      dots = []
      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          dots.push({ x, y })
        }
      }
    }

    // Matches canvas resolution to viewport + DPR (capped at 2x), then relays out the grid.
    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      canvas!.style.width = `${width}px`
      canvas!.style.height = `${height}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0) // setTransform, not scale — avoids compounding on repeat resizes
      layoutDots()
    }

    resize()
    window.addEventListener('resize', resize)

    // One-time render at resting state, used instead of the animation loop under reduced motion.
    function drawStatic() {
      ctx!.clearRect(0, 0, width, height)
      ctx!.fillStyle = dotColor
      for (const dot of dots) {
        ctx!.beginPath()
        ctx!.arc(dot.x, dot.y, BASE_RADIUS, 0, Math.PI * 2)
        ctx!.fill()
      }
    }

    if (prefersReducedMotion) {
      drawStatic()
      return () => window.removeEventListener('resize', resize)
    }

    // Cursor position; starts off-screen so nothing glows before the first move.
    const mouse = { x: -Infinity, y: -Infinity }
    let frameId: number

    function handlePointerMove(e: PointerEvent) {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    // Snap back off-screen on leave, or the last-known dots would glow forever.
    function handlePointerLeave() {
      mouse.x = -Infinity
      mouse.y = -Infinity
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', handlePointerLeave)

    // Per-frame: size/color each dot by distance to the cursor (t: 0 = resting, 1 = right on top).
    function draw() {
      ctx!.clearRect(0, 0, width, height)

      for (const dot of dots) {
        const distance = Math.hypot(dot.x - mouse.x, dot.y - mouse.y)
        const t = Math.max(0, 1 - distance / INFLUENCE_RADIUS)

        ctx!.beginPath()
        ctx!.arc(dot.x, dot.y, BASE_RADIUS + (MAX_RADIUS - BASE_RADIUS) * t, 0, Math.PI * 2)

        if (t > 0) {
          ctx!.fillStyle = accentColor
          ctx!.shadowColor = accentColor
          ctx!.shadowBlur = MAX_GLOW_BLUR * t
        } else {
          ctx!.fillStyle = dotColor
          ctx!.shadowBlur = 0 // shadowBlur persists on the context otherwise
        }
        ctx!.fill()
      }

      frameId = requestAnimationFrame(draw)
    }

    frameId = requestAnimationFrame(draw)

    // Cleanup runs on unmount and before each re-run (theme/motion-preference changes).
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [theme, prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      // Fixed + negative z-index: stays behind content; pointer-events-none: never blocks clicks.
      className="pointer-events-none fixed inset-0 -z-10"
    />
  )
}
