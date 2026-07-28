/*
  animation.ts
  Shared Framer Motion scroll-reveal preset — fade + rise into place once,
  as content scrolls into view. Applied consistently across every section
  (spread onto a motion element, paired with a `transition` for duration/
  delay) so they all "float in" the same way rather than each section
  inventing its own reveal.
*/
export const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
}
