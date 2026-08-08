/*
  Hero.tsx
  The #hero section (first thing visible after the loading intro): name,
  title line, bio, and CTA buttons, plus a placeholder avatar circle since
  there's no profile photo yet. Content lives in src/data/profile.ts. Text
  block and avatar float in on load (Framer Motion, see src/lib/animation.ts)
  rather than appearing statically — `whileInView` still applies even though
  Hero is on screen at first paint, since "in view" is true immediately.
*/
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { FADE_UP } from '@/lib/animation'

export function Hero() {
  return (
    <section id="hero" className="flex min-h-svh items-center px-6 py-32">
      <div className="mx-auto grid w-full max-w-5xl gap-12 md:grid-cols-[1.2fr_1fr] md:items-center">
        <motion.div {...FADE_UP} transition={{ duration: 0.5, ease: 'easeOut' }} className="text-center md:text-left">
          <p className="font-mono text-base tracking-widest text-accent uppercase">Hi, I'm</p>
          <h1 className="mt-2 font-display text-6xl font-medium md:text-7xl">{profile.name}</h1>
          <p className="mt-3 text-xl text-fg-muted">{profile.title}</p>
          <p className="mt-2 max-w-xl font-display text-lg text-accent italic md:mx-0 mx-auto">{profile.mission}</p>
          <p className="mt-6 max-w-xl text-lg text-fg-muted md:mx-0 mx-auto">{profile.bio}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href={profile.cvPath}
              download
              className="rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-colors [&:hover]:bg-accent-dim"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 text-base font-medium transition-colors [&:hover]:border-accent [&:hover]:text-accent"
            >
              Contact
            </a>
          </div>
        </motion.div>

        {/* Placeholder avatar — swap for a real photo once one's ready */}
        <motion.div
          {...FADE_UP}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          className="mx-auto flex size-48 items-center justify-center rounded-full border border-border bg-bg-elevated font-display text-4xl text-accent md:size-64"
        >
          {profile.initials}
        </motion.div>
      </div>
    </section>
  )
}
