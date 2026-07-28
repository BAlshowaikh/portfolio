/*
  Contact.tsx
  Static links (email, LinkedIn, GitHub) beside a Formspree-backed form.
  Requires VITE_FORMSPREE_ID in .env.local (see README) — until that's
  set, submitting shows a friendly "not configured yet" error instead of
  firing a request at a placeholder endpoint.
*/
import { useEffect, useState, type SyntheticEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiCheckCircle, FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import { contact } from '@/data/contact'
import { SectionHeading } from '@/components/common/SectionHeading'
import { FADE_UP } from '@/lib/animation'

const SUCCESS_TOAST_DURATION_MS = 4000

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined

type Status = 'idle' | 'submitting' | 'success' | 'error'

const STATIC_LINKS = [
  { label: contact.email, href: `mailto:${contact.email}`, icon: FiMail },
  { label: 'LinkedIn', href: contact.linkedinUrl, icon: FiLinkedin },
  { label: 'GitHub', href: contact.githubUrl, icon: FiGithub },
]

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  // Auto-dismisses the success toast rather than leaving it on screen forever.
  useEffect(() => {
    if (status !== 'success') return
    const timeout = setTimeout(() => setStatus('idle'), SUCCESS_TOAST_DURATION_MS)
    return () => clearTimeout(timeout)
  }, [status])

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!FORMSPREE_ID) {
      setStatus('error')
      return
    }

    setStatus('submitting')
    const form = event.currentTarget
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="flex min-h-svh flex-col items-center justify-center gap-12 px-6 py-24">
      <SectionHeading lines={['Get In', 'Touch']} />

      <div className="grid w-full max-w-3xl gap-10 sm:grid-cols-2">
        <motion.div {...FADE_UP} transition={{ duration: 0.5, ease: 'easeOut' }} className="flex flex-col gap-5">
          <p className="text-base leading-relaxed text-fg-muted">
            Have a project in mind or just want to say hi? Reach out through any of these:
          </p>
          {STATIC_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              className="flex items-center gap-4 rounded-xl border border-border bg-bg-elevated px-5 py-4 text-base font-medium text-fg-muted transition-colors [&:hover]:border-accent/60 [&:hover]:text-accent"
            >
              <Icon className="size-5 shrink-0" />
              {label}
            </a>
          ))}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          {...FADE_UP}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          className="flex flex-col gap-3"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Name"
            className="rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            className="rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <textarea
            name="message"
            required
            minLength={10}
            rows={4}
            placeholder="Message"
            className="resize-none rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-accent/40 bg-accent px-4 py-3 text-sm font-medium text-white transition-all disabled:opacity-60 [&:hover]:border-accent [&:hover]:shadow-xl [&:hover]:shadow-accent/50"
          >
            <FiSend className="size-4" />
            {status === 'submitting' ? 'Sending…' : 'Send message'}
          </button>

          {status === 'error' && (
            <p className="text-sm text-red-400">
              {FORMSPREE_ID
                ? 'Something went wrong — please try again or email me directly.'
                : 'Contact form isn’t configured yet — email me directly for now.'}
            </p>
          )}
        </motion.form>
      </div>

      <AnimatePresence>
        {status === 'success' && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-0 z-40 bg-bg/70 backdrop-blur-sm"
            />
            <motion.div
              role="status"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed top-1/2 left-1/2 z-50 flex w-[90vw] max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-accent/60 bg-bg-elevated px-10 py-10 text-center shadow-xl shadow-accent/30"
            >
              <FiCheckCircle className="size-10 text-accent" />
              <p className="text-lg font-medium text-fg">Message sent!</p>
              <p className="text-sm text-fg-muted">Thanks for reaching out — I'll get back to you soon.</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
