/*
  Experience.tsx
  The #experience section: org/period on the left, a centered scroll-linked
  glowing line, role/description on the right. The line isn't static — it
  grows downward as the section scrolls through view, tracked via Framer
  Motion's scroll-linked useScroll, with a glowing dot at its current tip.
  Mirrors the scroll-driven timeline on redoyanulhaque.me's Experience section
  (checked directly against the live site — a uniform-width line that fades
  from transparent to solid accent purple, no taper).
*/
import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { experience } from '@/data/experience'
import { SectionHeading } from '@/components/common/SectionHeading'
import { FADE_UP } from '@/lib/animation'

const DOT_SIZE = 14 // px, matches the size-3.5 core dot below

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [trackHeight, setTrackHeight] = useState(0)

  // Measures the track's real pixel height so the dot's scroll-linked
  // translateY (below) can be expressed in px rather than a layout-
  // triggering percentage. Re-measures on resize since text reflow changes it.
  useLayoutEffect(() => {
    function measure() {
      if (trackRef.current) setTrackHeight(trackRef.current.offsetHeight)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // 0 when the track's top is 85% down the viewport (just starting to
  // enter view), 1 when its bottom reaches 35% down — the line finishes
  // growing a little before the last entry scrolls past.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.85', 'end 0.35'],
  })
  // Pixel range (not %) so this drives a translateY transform, not `top` —
  // `top`/`height` force a layout reflow every scroll frame, which on a
  // page already animating the dot-grid background was choppy ("jumping").
  // scaleY/translateY are compositor-only and stay smooth under that load.
  const dotY = useTransform(scrollYProgress, [0, 1], [-DOT_SIZE / 2, trackHeight - DOT_SIZE / 2])

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-32">
      <SectionHeading lines={['Career &', 'Experience']} />

      <div ref={trackRef} className="relative mt-20">
        {/* Accent fill line: fixed-height div, scaled 0->1 via scaleY
            (anchored to the top via originY) rather than animating height directly.
            Sits at the left edge on mobile (room is too tight for a centered
            3-column layout there) and moves to center at md, matching the
            timeline grid's own mobile->desktop column switch below. */}
        <motion.div
          style={{ scaleY: scrollYProgress, originY: 0, x: '-50%' }}
          className="absolute top-0 left-3 h-full w-0.5 bg-gradient-to-b from-transparent via-accent-soft to-accent shadow-[0_0_8px_1px_var(--color-accent-glow)] md:left-1/2"
        />
        {/* Glowing dot at the fill line's current tip — a large soft blurred
            radial-gradient halo behind a small solid core, for a lens-flare
            style bloom rather than the harder-edged look box-shadow alone gives. */}
        <motion.span style={{ x: '-50%', y: dotY }} className="absolute top-0 left-3 md:left-1/2">
          <span
            className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl"
            style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
          />
          <span className="relative block size-3.5 rounded-full bg-white shadow-[0_0_10px_3px_var(--color-accent),0_0_24px_10px_var(--color-accent-glow)]" />
        </motion.span>

        <div className="space-y-12 md:space-y-20">
          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              {...FADE_UP}
              transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.12 }}
              className="grid grid-cols-1 gap-y-3 pl-10 md:grid-cols-[1fr_3rem_1fr] md:gap-x-2 md:gap-y-0 md:pl-0"
            >
              <div>
                <p className="text-2xl font-semibold md:text-3xl">{item.org}</p>
                <p className="mt-1 font-mono text-base tracking-widest text-accent uppercase">{item.period}</p>
              </div>
              <div className="hidden md:block" />
              <div>
                <h3 className="font-display text-lg font-medium md:text-xl">{item.role}</h3>
                <p className="mt-2 text-fg-muted">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
