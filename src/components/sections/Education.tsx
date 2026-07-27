/*
  Education.tsx
  "Dossier"-style record card for the CV's two education entries.
  Header + each entry row + footer fade/rise into place on scroll
  (Framer Motion `whileInView`, staggered by index) rather than
  appearing statically.
*/
import { motion } from 'framer-motion'
import { FiAward, FiBookOpen, FiCalendar } from 'react-icons/fi'
import { education } from '@/data/education'
import { SectionHeading } from '@/components/common/SectionHeading'

const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
}

export function Education() {
  return (
    <section
      id="education"
      className="flex min-h-svh flex-col items-center justify-center gap-12 px-6 py-24"
    >
      <SectionHeading lines={['My', 'Education']} />

      <article
        aria-label="Academic record"
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-[0_24px_80px_-48px_var(--color-accent-glow)]"
      >
        <motion.header
          {...FADE_UP}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative border-b border-border px-6 py-7 sm:px-9"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-accent">
            <FiBookOpen aria-hidden="true" className="size-3.5" />
            Academic record
          </div>
          <h3 className="text-2xl font-medium sm:text-3xl">Education dossier</h3>
        </motion.header>

        <div className="relative">
          {education.map((entry, index) => (
            <motion.section
              key={entry.id}
              aria-labelledby={`${entry.id}-institution`}
              {...FADE_UP}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 + index * 0.12 }}
              className="grid gap-6 border-b border-border px-6 py-8 last:border-b-0 sm:grid-cols-[5rem_1fr_auto] sm:items-center sm:px-9"
            >
              <div className="flex items-center gap-4 sm:block">
                <span className="font-mono text-xs text-fg-muted">0{index + 1}</span>
                <div className="mt-0 h-px flex-1 bg-border sm:mt-3 sm:w-10" />
              </div>

              <div>
                <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-fg-muted">
                  {index === 0 ? 'Undergraduate degree' : 'Professional credential'}
                </p>
                <h4 id={`${entry.id}-institution`} className="text-xl font-medium sm:text-2xl">
                  {entry.institution}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{entry.degree}</p>
              </div>

              <dl className="grid min-w-44 grid-cols-[auto_1fr] gap-x-3 gap-y-3 border-t border-border pt-5 text-sm sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
                <dt className="flex items-center gap-2 text-fg-muted">
                  <FiCalendar aria-hidden="true" className="size-3.5 text-accent" />
                  Date
                </dt>
                <dd className="text-right font-medium text-fg">{entry.period}</dd>

                {entry.meta && (
                  <>
                    <dt className="flex items-center gap-2 text-fg-muted">
                      <FiAward aria-hidden="true" className="size-3.5 text-accent" />
                      GPA
                    </dt>
                    <dd className="text-right font-mono font-medium text-accent">
                      {entry.meta.replace('GPA:', '').trim()}
                    </dd>
                  </>
                )}
              </dl>
            </motion.section>
          ))}
        </div>
      </article>
    </section>
  )
}
