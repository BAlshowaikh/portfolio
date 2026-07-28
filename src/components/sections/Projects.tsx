/*
  Projects.tsx
  The #projects section: a horizontally scrolling card row. The section
  pins itself (sticky) while the page's own vertical scroll position drives
  the row's horizontal scrollLeft, so normal vertical scrolling "becomes"
  horizontal card movement until the last card is reached, then normal
  vertical scrolling resumes.

  Hover is plain CSS (`group`/`group-hover`) — no JS tracking. The grow/glow
  transform lives on the outer `article`, while rounding + overflow-hidden
  live on an inner wrapper that is never itself transformed. Chromium
  miscalculates the border-radius clip mask on an element that is
  simultaneously being scaled, which shows up as square corners; keeping
  the two concerns on separate elements avoids that.
*/
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiFolder, FiGithub } from 'react-icons/fi'
import { projects, type Project } from '@/data/projects'
import { SectionHeading } from '@/components/common/SectionHeading'
import { FADE_UP } from '@/lib/animation'

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sectionElement = sectionRef.current
    const scrollerElement = scrollerRef.current
    if (!sectionElement || !scrollerElement) return
    const section: HTMLElement = sectionElement
    const scroller: HTMLDivElement = scrollerElement

    let horizontalDistance = 0
    let frameId = 0

    function updateScroll() {
      frameId = 0
      const progress = Math.min(
        Math.max(window.scrollY - section.offsetTop, 0),
        horizontalDistance,
      )
      scroller.scrollLeft = progress
    }

    function requestScrollUpdate() {
      if (!frameId) frameId = window.requestAnimationFrame(updateScroll)
    }

    function updateSize() {
      horizontalDistance = Math.max(scroller.scrollWidth - scroller.clientWidth, 0)
      section.style.height = `${window.innerHeight + horizontalDistance}px`
      updateScroll()
    }

    const resizeObserver = new ResizeObserver(updateSize)
    resizeObserver.observe(scroller)
    window.addEventListener('resize', updateSize)
    window.addEventListener('scroll', requestScrollUpdate, { passive: true })
    updateSize()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateSize)
      window.removeEventListener('scroll', requestScrollUpdate)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative min-h-svh">
      <div className="sticky top-0 flex min-h-svh flex-col justify-center overflow-hidden py-24">
        <div className="mx-auto w-full max-w-5xl px-6">
          <SectionHeading lines={['Selected', 'Projects']} />
        </div>

        <div
          ref={scrollerRef}
          className="project-scroller mt-12 flex gap-6 overflow-x-auto px-6 pt-3 pb-4"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
          <div aria-hidden="true" className="w-px shrink-0" />
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      {...FADE_UP}
      transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.08 }}
      className="w-[320px] shrink-0 snap-start md:w-[380px]"
    >
      <article className="group relative h-full transition-transform duration-300 [&:hover]:z-10 [&:hover]:scale-[1.04]">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated transition-shadow duration-300 [.group:hover_&]:border-accent/60 [.group:hover_&]:shadow-xl [.group:hover_&]:shadow-accent/30">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-accent/15 to-accent-dim/10">
            <FiFolder className="size-10 text-accent/50" />

            {/* Purple "glass" overlay — translucent + blurred, not a solid fill, so the thumbnail stays visible underneath */}
            <div className="absolute inset-0 flex items-center justify-center gap-3 bg-accent/5 opacity-0 backdrop-blur-sm transition-opacity duration-300 [.group:hover_&]:opacity-100">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-accent-dim transition-colors [&:hover]:bg-white/90"
                >
                  Visit Site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/70 px-4 py-2 text-sm font-medium text-white transition-colors [&:hover]:bg-white/10"
                >
                  <FiGithub className="size-4" /> GitHub Repo
                </a>
              )}
            </div>
          </div>

          <div className="p-6">
            {project.award && (
              <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                <FiAward className="size-3.5" />
                {project.award}
              </p>
            )}
            <h3 className="font-display text-lg font-medium">{project.title}</h3>
            <p className="mt-2 text-sm text-fg-muted">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded-full border border-border px-2 py-0.5 text-xs text-fg-muted">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  )
}
