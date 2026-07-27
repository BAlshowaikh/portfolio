# Batool Alshowaikh — Portfolio

Personal developer portfolio: About, Experience, Projects, Tech Stack, Education, and Contact sections, styled with a 3D loading intro, a purple cursor-reactive dot-grid background, and a dark/light theme toggle.

See [`DEVLOG.md`](./DEVLOG.md) for a running log of what's been built and why.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (theme tokens defined in `src/index.css`, dark/light via a `data-theme` attribute)
- [Framer Motion](https://motion.dev/) for animation (scroll reveals, nav active-indicator, intro transition, Tech Stack filter transitions)
- [react-three-fiber](https://r3f.docs.pmnd.rs/) + drei for the 3D loading intro
- [react-icons](https://react-icons.github.io/react-icons/) for a handful of tech-stack/UI icons (most Tech Stack logos come from [skillicons.dev](https://skillicons.dev) instead — real multi-color brand icons)
- [Formspree](https://formspree.io/) for the contact form (see setup below)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build
npm run lint      # ESLint
npm run preview   # preview the production build locally
```

### Contact form setup

The Contact section's form POSTs to Formspree. Create a form at [formspree.io](https://formspree.io/), then add its ID to a `.env.local` file in the repo root (gitignored):

```
VITE_FORMSPREE_ID=your_form_id_here
```

Without it, the form still renders but shows a "not configured yet" message on submit instead of sending.

## Project structure

```
src/
  main.tsx, App.tsx, index.css
  context/       # ThemeContext (dark/light theme state)
  hooks/         # useTheme, useActiveSection, useScrollProgress, usePrefersReducedMotion
  components/
    common/      # SectionHeading, ThemeToggle
    layout/      # Navbar, DotGridBackground, ScrollProgressBar
    intro/       # LoadingIntro — 3D scene, lazy-loaded
    sections/    # Hero, Experience, Projects, TechStack, Education, Contact
  data/          # content for each section, sourced from the CV
```

## Deployment

Deploys to Vercel from the `main` branch (no base-path config needed — Vercel auto-detects Vite). Remember to add `VITE_FORMSPREE_ID` in Vercel's environment variable settings too, not just locally.
