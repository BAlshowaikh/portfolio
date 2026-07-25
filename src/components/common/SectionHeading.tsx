/*
  SectionHeading.tsx
  Shared two-line heading used at the top of each content section (first
  line neutral, second line accent-colored) — keeps that pattern
  consistent across Experience, Projects, Tech Stack, etc. instead of each
  section re-implementing its own heading markup.
*/
interface SectionHeadingProps {
  lines: [string, string]
}

export function SectionHeading({ lines }: SectionHeadingProps) {
  return (
    <h2 className="text-center font-display text-4xl font-medium md:text-5xl">
      <span className="block">{lines[0]}</span>
      <span className="block text-accent">{lines[1]}</span>
    </h2>
  )
}
