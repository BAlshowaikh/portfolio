# Batool Alshowaikh — Portfolio

Personal developer portfolio: About, Projects, Experience, Tech Stack, Education, and Contact sections, styled with a 3D loading intro, a purple cursor-reactive dot-grid background, and a dark/light theme toggle.

See [`PLAN.md`](./PLAN.md) for the full design/implementation plan and [`DEVLOG.md`](./DEVLOG.md) for a running log of what's been built and why.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (theme tokens defined in `src/index.css`, dark/light via a `data-theme` attribute)
- [Framer Motion](https://motion.dev/) for animation (added, not yet wired into sections)
- [react-three-fiber](https://r3f.docs.pmnd.rs/) + drei for the 3D loading intro (added, not yet built)
- [react-icons](https://react-icons.github.io/react-icons/) for tech stack logos (added, not yet used)
- [Formspree](https://formspree.io/) for the contact form (planned, not yet added)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build
npm run lint      # ESLint
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  main.tsx, App.tsx, index.css
  context/       # ThemeContext (dark/light theme state)
  hooks/         # useTheme, and section-scroll/motion hooks as they're added
  components/
    common/      # small reusable primitives (ThemeToggle, etc.)
    layout/      # Navbar, DotGridBackground (not yet built)
    intro/       # LoadingIntro — 3D scene (not yet built)
    sections/    # Hero, Experience, Projects, TechStack, Education, Contact (not yet built)
  data/          # content for each section, sourced from the CV (not yet added)
  types/         # shared TypeScript types (not yet added)
```

## Deployment

Deploys to Vercel from the `main` branch (no base-path config needed — Vercel auto-detects Vite).
