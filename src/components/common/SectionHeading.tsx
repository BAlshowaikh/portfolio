/*
  SectionHeading.tsx
  Shared two-line heading used at the top of each content section (first
  line neutral, second line accent-colored) — keeps that pattern
  consistent across Experience, Projects, Tech Stack, etc. instead of each
  section re-implementing its own heading markup. Floats in on scroll via
  the shared FADE_UP preset (see src/lib/animation.ts) so every section's
  heading animates the same way without each one wiring it up separately.
*/
import { motion } from 'framer-motion'
import { FADE_UP } from '@/lib/animation'

interface SectionHeadingProps {
  lines: [string, string]
}

export function SectionHeading({ lines }: SectionHeadingProps) {
  return (
    <motion.h2
      {...FADE_UP}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="text-center font-display text-4xl font-medium md:text-5xl"
    >
      <span className="block">{lines[0]}</span>
      <span className="block text-accent">{lines[1]}</span>
    </motion.h2>
  )
}
