# Dev Log

A running record of what's been built, in what order, and why. See `PLAN.md` for the forward-looking plan this is tracking against.

## 2026-07-23 — Project scaffold, theme system

- Scaffolded the project with `npm create vite@latest` (React + TypeScript template). It initially created the project one folder too deep (`portfolio/portfolio/`); moved everything up to the repo root.
- Installed the core stack: `tailwindcss` + `@tailwindcss/vite`, `framer-motion`, `three` + `@react-three/fiber` + `@react-three/drei`, `react-icons`, and self-hosted fonts via `@fontsource` (Space Grotesk, Inter, JetBrains Mono).
- Added a Vite path alias (`@/*` → `src/*`) in `vite.config.ts` and `tsconfig.app.json` so imports don't rely on relative `../../` chains.
- Built the theme system:
  - `src/context/theme-context.ts` holds the React context + `Theme` type on its own, separate from the provider component. This split exists because of an ESLint rule (`react-refresh/only-export-components`) — a file that exports both a component and a non-component value (like a context object) breaks Vite's fast refresh, so the context lives in a plain `.ts` file and the component lives in `ThemeContext.tsx`.
  - `src/context/ThemeContext.tsx` — the `ThemeProvider`, reads the initial theme from `localStorage` (falling back to the OS `prefers-color-scheme`), and syncs the `data-theme` attribute on `<html>` whenever it changes.
  - `src/hooks/useTheme.ts` — small hook wrapping `useContext(ThemeContext)`, throws if used outside the provider (catches the mistake of forgetting to wrap `<App />`).
  - `index.html` has a small blocking inline `<script>` that sets `data-theme` *before* React mounts — without it, the page would flash the default (dark) theme for a frame even if the user has light mode saved.
- Defined the color palette as CSS variables in `src/index.css` using Tailwind v4's `@theme` block (dark values by default, overridden under `[data-theme="light"]`). Tailwind v4 auto-generates utilities like `bg-bg`, `text-fg`, `border-accent` from these `--color-*` variables, so the same class names work in both themes without `dark:` prefixes everywhere.
- Removed the default Vite template content (demo `App.tsx`, `App.css`, logo assets, `icons.svg`) and replaced with a minimal placeholder `App.tsx` that renders a `ThemeToggle` to confirm the whole chain (Tailwind + fonts + theme context) works end to end.
- Verified with `npm run lint` and `npm run build` — both pass clean.

**Still placeholder/not built yet:** `DotGridBackground`, `Navbar`, `LoadingIntro`, and all content sections (Hero, Experience, Projects, Tech Stack, Education, Certifications, Contact) — see `PLAN.md` for the order these are being built in.

## 2026-07-23 — Docs pass + dot-grid background

- Rewrote `README.md` to describe the actual project (was still Vite's default template text) and added this `DEVLOG.md`.
- Added file-header comments and clarifying inline comments to every file from the previous step (theme system, `App.tsx`, `main.tsx`, `vite.config.ts`, `index.css`).
- Built `DotGridBackground` (`src/components/layout/DotGridBackground.tsx`): a fixed canvas behind all content, drawing a grid of dots that grow and glow purple near the cursor, fading back to a dim resting state with distance — the purple recolor of akkila.dev's green hover effect described in `PLAN.md`.
  - Colors aren't hardcoded in the component; it reads `--dot-color` and `--color-accent` from the CSS custom properties in `index.css` via `getComputedStyle`, so it automatically matches whichever theme is active. `--dot-color` is a new plain custom property (not under Tailwind's `--color-*` @theme namespace) since it's only ever read by this JS, never used as a Tailwind class.
  - Added `usePrefersReducedMotion` (`src/hooks/`) so the grid can fall back to a single static render (no animation loop, no pointer listeners) for visitors with that OS setting.
  - Mounted in `App.tsx` behind the placeholder content; removed the `bg-bg` class that was on `<main>` since it would've painted an opaque rectangle over the canvas — the page background comes from `body` in `index.css` instead, letting the dots show through underneath foreground content.
- Verified with `npm run lint` and `npm run build` — both pass clean.
- Tuned `DotGridBackground`'s `INFLUENCE_RADIUS` down from 160px to 80px so fewer dots light up per hover.

## 2026-07-24 — Navbar

- Built `Navbar` (`src/components/layout/Navbar.tsx`): fixed floating pill with an icon+label link per section (About, Experience, Projects, Tech Stack, Education, Certifications, Contact), a sliding highlight behind the active link (Framer Motion `layoutId`), the `ThemeToggle` folded into the pill, and a thin scroll-progress bar across the top of the viewport.
- Added two hooks it depends on:
  - `useActiveSection` (`src/hooks/`) — scrollspy via `IntersectionObserver` with a thin trigger band near vertical center, reports which section id counts as "active."
  - `useScrollProgress` (`src/hooks/`) — scroll listener reporting how far down the page as a 0-1 fraction, drives the progress bar.
  - `PLAN.md` sketched these as a single `useActiveSection` hook; split into two since they're unrelated browser APIs solving unrelated problems.
- `App.tsx` now renders `<Navbar />` plus one placeholder `<section id="...">` per nav item (just a heading, full viewport height) so the navbar has real anchors to link to, scrollspy, and scroll past. These get replaced by the real section components one at a time in step 5 — ids stay the same so `Navbar` won't need touching again.
- `index.css`: added `scroll-behavior: smooth` and `scroll-margin-top` on `section[id]` so anchor-jumping doesn't land a section's heading directly under the fixed pill.
- Verified with `npm run lint` and `npm run build` — both pass clean.
- **Fix 1 — indicator stuttering through intermediate items on click:** clicking a nav link made the highlight stutter through every section in between instead of gliding straight to the target, because the browser's smooth-scroll passes through intermediate sections and `useActiveSection`'s `IntersectionObserver` reported each one as briefly active along the way. Fixed with a `manualId` override in `Navbar`, set immediately on click so the highlight jumps straight to the clicked link, held until the scroll finishes (`scrollend` event, with an 800ms timeout fallback), then handed back to the scrollspy.
- **Fix 2 — indicator still not smooth after fix 1:** two compounding causes. (a) `useScrollProgress` lived inside `Navbar`, so its state updates on nearly every scroll frame were re-rendering the whole navbar dozens of times per second, competing with `DotGridBackground`'s animation loop for the main thread — pulled it out into its own `ScrollProgressBar` component (`src/components/layout/`), now mounted as a sibling of `Navbar` in `App.tsx` instead of nested inside it, so its re-renders no longer touch the navbar at all. (b) the indicator relied on Framer Motion's automatic `layoutId` shared-layout matching across a conditionally-mounted `motion.span` (only the active link rendered one) — replaced with a single persistent indicator `motion.span`, whose `x`/`y`/`width`/`height` are measured directly from the active link's `getBoundingClientRect()` (via `useLayoutEffect`, re-measured on `activeId` change and window resize) and animated explicitly. More predictable than the auto-FLIP approach, same technique most tab components (Radix, MUI) use for sliding indicators.
- Verified with `npm run lint` and `npm run build` — both pass clean.

## 2026-07-24 — Loading intro

- Built `LoadingIntro` (`src/components/intro/LoadingIntro.tsx`): full-screen overlay with a rotating wireframe icosahedron (`@react-three/fiber`), a 0→100% counter ticking over ~2.5s, a "Skip" button, then a fade-out revealing the site. Falls back to a plain, unanimated fade under `prefers-reduced-motion` (no canvas, no counter).
- `App.tsx`: shows the intro once per browser tab session (`sessionStorage` flag, checked synchronously in `useState`'s initializer so there's no flash either way), and loads it via `React.lazy()` + `Suspense` so the three.js/r3f bundle is only downloaded by visitors who actually see the intro. Confirmed with a production build — main bundle stayed ~325KB, `LoadingIntro` split into its own ~882KB (234KB gzip) chunk that only loads on demand.
- The exit fade is handled inside `LoadingIntro` itself (local `isExiting` state driving an opacity animation, calling `onFinish` when it completes) rather than via Framer Motion's `AnimatePresence` at the `App.tsx` level — avoids known friction between `AnimatePresence` and `React.lazy`/`Suspense` boundaries.
- Verified with `npm run lint` and `npm run build` — both pass clean.
- **Follow-up tweaks, based on feedback after seeing it running:**
  - Background and text are now hardcoded light colors (`INTRO_BG`, `INTRO_FG_MUTED`, `INTRO_ACCENT` constants in `LoadingIntro.tsx`), independent of the site's dark/light toggle — the intro is always light regardless of which theme is active, a deliberate design choice.
  - Percentage counter dropped `padStart(3, '0')` — was showing `012`, `013`; now shows plain `12`, `13`.
  - Load duration increased from 2.5s → 3s → 5s (`LOAD_DURATION_MS`).
  - Added a scrolling title ticker ("Full-Stack Developer • AI Enthusiast • Backend Specialist", looping continuously) — mirrors the loading-screen style on redoyanulhaque.me. Iterated on placement/size twice: first confined to the diamond's own square, then widened to span the full viewport, vertically centered behind the diamond as a large backdrop layer (`text-3xl`/`text-5xl`, up from `text-sm`). Implemented as a `@keyframes intro-ticker` translateX loop in `index.css` (text rendered twice back-to-back so the `-50%` loop point is seamless), skipped entirely under `prefers-reduced-motion` (shown as static, non-scrolling text instead).
- Verified with `npm run lint` and `npm run build` — both pass clean.
- `LOAD_DURATION_MS` bumped again to 8s (manual edit).

## 2026-07-25 — Hero section

- Built the real `Hero` component (`src/components/sections/Hero.tsx`), replacing the `#hero` placeholder in `App.tsx`: name, title line, bio, and CTA buttons ("Download CV", "Contact") on the left, a placeholder avatar circle with initials ("BA") on the right — two columns on desktop, stacked centered on mobile. No "View Projects" CTA — dropped as redundant with the existing Projects nav link.
- Added `src/data/profile.ts` — name/title/bio/CV path, sourced from the CV, kept out of the component per `PLAN.md`'s data-file structure.
- Copied `Batool_ALshowaikh_CV.pdf` into `public/` (from `Personal Info\`) so the "Download CV" button links to a real file — original left untouched.
- Verified with `npm run lint` and `npm run build` — both pass clean.

## 2026-07-25 — Experience section

- Built `Experience` (`src/components/sections/Experience.tsx`): org/period on the left, role/description on the right, a centered vertical line between them that grows downward as the section scrolls into view (Framer Motion `useScroll`), with a glowing dot at its current tip. Content: the two real internships from the CV's "WORK EXPERIENCE" section (AWS CIC, Nasser AI) — the General Assembly bootcamp fellowship was initially drafted as a third entry but moved out, since it belongs in Education per the CV's own grouping.
- Added `src/data/experience.ts` and the shared `src/components/common/SectionHeading.tsx` (two-line heading pattern, reused by every section from here on).
- Used the (now-connected) Chrome extension to inspect redoyanulhaque.me's Experience section directly rather than guessing from a text-only fetch (a client-rendered React app returns an empty shell to a plain HTML fetch).
- **Several rounds of visual iteration against reference screenshots**, each a real correction, not a guess landing right the first time:
  - First pass mirrored the reference's split-column desktop layout with per-entry dots on a static full-height line — reworked to a single scroll-linked growing line per feedback, with org/period and role/description swapped to the requested sides.
  - The line's shape went through three iterations: a hard-edged CSS `clip-path` diamond (too sharp, middle too wide) → a smooth SVG bezier "spindle" taper (still wrong) → directly re-inspecting the live reference site revealed it isn't tapered at all — just a uniform ~2px width fading from transparent to solid accent. The spindle interpretation had come from a cropped reference screenshot that only showed a thin vertical slice, misread as a taper.
  - The tip dot went from plain `box-shadow` to a layered radial-gradient "bloom" (blurred halo behind a small solid core) to match a lens-flare-style reference image.
  - **Root-caused a real jank bug**, not just a tuning pass: the dot/line were animated via `top`/`height`, CSS layout properties that force a reflow every scroll frame — choppy on a page already running `DotGridBackground`'s own animation loop. Fixed by switching to `scaleY`/`translateY` (compositor-only `transform`, no layout), which required measuring the track's pixel height (`useLayoutEffect` + resize listener) so the dot's motion value could be expressed in px instead of a layout-triggering %.
  - Briefly tried removing the global `scroll-behavior: smooth` (reasoning: it eases all scroll input, including plain wheel/trackpad, adding inherent lag to any scroll-linked animation) — reverted immediately on request; global smooth-scroll stays as-is.
- Global font bump: `html { font-size: 112.5% }` in `index.css` (a percentage, not a hardcoded `px`, so it still respects a visitor's own browser font-size setting) — every `rem`-based Tailwind size site-wide scales up proportionally from this one rule.
- `Navbar.tsx`: added `whitespace-nowrap` to nav labels — "Tech Stack" had started wrapping onto two lines once the font bump above made it wider than the pill link's available space.
- A reported "navbar disappears when scrolling down" bug could not be reproduced after thorough testing (scrolled the whole page in small steps via the browser extension, nav stayed visible throughout) — confirmed resolved/not reproducing by the time of writing, root cause unconfirmed.
- Verified with `npm run lint` and `npm run build` — both pass clean.

## 2026-07-25 — Projects section

- Built `Projects` (`src/components/sections/Projects.tsx`) and `src/data/projects.ts`: the six projects from the CV's "PROJECTS" section (CoHub, Promptly, Bunian, BookRental, ChargerRental, Machine Learning Projects) as a horizontally scrolling card row. `githubUrl`/`liveUrl` fields exist on each project but are left unset — no verified real repo/demo URLs yet, so nothing was fabricated; add real links there when available.
- **Scroll mechanism went through a real debugging cycle.** First implementation redirected mouse-wheel `deltaY` into the row's `scrollLeft` directly (matching the original `PLAN.md` spec). Reported as "doesn't work at all" — worked through it via DevTools together (checked `scrollWidth`/`clientWidth`/computed `overflow-x` on the actual scroller element to rule out a few theories, including a flex `min-width:auto` containment issue in `App.tsx` that turned out not to be the actual cause here). Root causes turned out to be: the wheel handler only read `deltaY` (trackpads/some mice send horizontal intent via `deltaX`), the listener was scoped to the row itself so it never fired when scrolling via the page's own scrollbar, and there wasn't a mechanism keeping the section pinned while the horizontal movement played out.
- Batool rewrote the mechanism herself with a more robust approach — the same "pin and translate" pattern the redoyanulhaque.me reference site actually uses: the section becomes `sticky`, sized taller than the viewport by exactly the row's overflow distance (`scroller.scrollWidth - scroller.clientWidth`), and a single page-level `scroll` listener (not a row-level `wheel` listener) drives `scroller.scrollLeft` directly from `window.scrollY` progress through that extra height. A `ResizeObserver` + resize listener recalculate the section height when the viewport width changes. Renamed the scrollbar-hiding class from `.no-scrollbar` to `.project-scroller` in `index.css` to match.
- Added a hover "glaze" to `ProjectCard`: the card scales up and lifts (`hover:scale-[1.04] hover:-translate-y-2`, plus `hover:z-10` so an enlarged card visually overlaps its neighbors correctly), and a purple gradient overlay fades in over the thumbnail with "View Project"/"GitHub" buttons — only rendered per-project when that project actually has a `liveUrl`/`githubUrl` set. Removed the old always-present-but-hidden link row beneath the description in favor of this single overlay location.
- Verified with `npm run lint` and `npm run build` — both pass clean.

## 2026-07-25 — Projects card hover rework

- Removed the JS-driven `elementFromPoint`/`pointermove` hover-tracking system from `Projects.tsx` entirely and rebuilt hover as plain CSS (`group`/`group-hover`), simplifying the component significantly.
- **Root-caused two real rendering bugs, not guesses:**
  - Chromium miscalculates the `border-radius` clip mask on an element that is simultaneously `overflow-hidden` and being `transform: scale`d — showed up as square corners and a clipped folder icon on hover. Fixed by splitting the concerns onto two nested elements: the outer `<article>` carries the hover transform (scale only, no clipping), while an inner `<div>` carries `rounded-2xl` + `overflow-hidden` + `border` + `bg` and is never itself transformed.
  - Card heights went uneven after that split — flexbox's default `align-items: stretch` was still stretching the (invisible) `<article>` flex item to match the tallest sibling, but the inner visual wrapper had no explicit height, so it only sized to its own content. Fixed with `h-full` on the inner wrapper.
- **Hover appeared to do nothing at all after that** — traced to `matchMedia('(hover: hover)').matches` returning `false` in Batool's Chrome, meaning Tailwind's `hover:`/`group-hover:` variants (auto-wrapped in `@media (hover: hover)` since Tailwind v3.4) were silently inert on this machine. Switched every hover/group-hover class to the arbitrary-variant form (`[&:hover]:`, `[.group:hover_&]:`), which compiles to a plain `:hover` selector with no media-feature guard.
- Card top edge was getting clipped flat on hover-scale — the `-translate-y-2` lift plus zero top padding on `.project-scroller` pushed the scaled card past the sticky section's `overflow-hidden` clip line. Dropped the lift per feedback (grow-only, no lift needed) and added `pt-3` to the scroller for headroom.
- Redesigned the hover overlay from a near-opaque purple fill to an actual frosted-glass look: `bg-accent/5` + `backdrop-blur-sm`, folder icon no longer fades out (stays visible, tinted, through the glass).
- Renamed the link buttons "View Project"/"GitHub" → "Visit Site"/"GitHub Repo"; added temporary `'#'` placeholders for every project's `githubUrl`/`liveUrl` so both buttons render everywhere until real links are available.
- Verified with `npm run lint` and `npm run build` — both pass clean.

## 2026-07-26 — Dropped Certifications

- Batool's call to cut the Certifications section from scope entirely. Removed its nav item + icon import from `Navbar.tsx` and its placeholder `<section>` from `App.tsx`'s `PLACEHOLDER_SECTIONS`. Updated `PLAN.md` and `README.md` so neither still lists it as upcoming work. Nav now runs About → Experience → Projects → Tech Stack → Education → Contact.

## 2026-07-26 — Tech Stack section

- Built `TechStack` (`src/components/sections/TechStack.tsx`) and `src/data/techStack.ts`: filterable icon grid sourced from the CV's "HIGHLIGHTED SKILLS" bullets (Languages, Frameworks & Libraries, Databases, Cloud & DevOps, Tools — Soft Skills/spoken languages excluded, not icon-representable). Modeled directly on aakarsh-devhq.vercel.app's Tech Stack section per a reference screenshot: pill filter buttons (All + one per category) above a card grid, switching filters zoom-fades the outgoing cards out and the incoming ones in (Framer Motion `AnimatePresence`, `mode="popLayout"` so remaining cards reflow immediately rather than waiting on exiting ones).
- First pass used `react-icons` tinted to the site's accent purple (matches the Projects/Experience visual language) — correctly built, but didn't match the reference's actual look: real multi-color brand logos (two-tone Python, JS on its yellow chip, Next.js's white circle), not single-color tinted icons. Switched to fetching real icons from **skillicons.dev**, a small public API built specifically for tech-stack showcases, themed to follow the site's own dark/light toggle (`useTheme`).
- **skillicons.dev's actual icon coverage was verified directly against the live API, not assumed** — an early WebFetch-based lookup gave confidently-stated but contradictory answers about which slugs exist (flatly wrong on a second pass over the same data), so trusted a direct `curl` per candidate slug and compared response byte-size instead: their "unknown icon" placeholder is a fixed 256 bytes, so any slug returning exactly that is unsupported, anything larger is real. Confirmed ~25 of the CV's skills are covered (Python, C#, PHP, Java, HTML, JS, TS, C++, .NET, Node, Express, React, Django, Bootstrap, Tailwind, MySQL, MongoDB, PostgreSQL, Scikit-learn, TensorFlow, AWS, VS Code, Visual Studio, GitHub, Git, PHPStorm) and ~9 aren't (generic SQL, Oracle SQL, SQL Server, Pandas, JWT, face-api, Mongoose, Netbeans, Ollama, LangChain) — those keep the local react-icons fallback from the first pass instead of being dropped, per Batool's call to show every real CV skill even at the cost of a small style mismatch.
- Data restructured from grouped-by-category arrays to one flat array with a `category` field per item — needed so `AnimatePresence` can track adds/removes by a stable `key` across the *entire* visible set when the filter changes, not just within one category's list.
- Verified with `npm run lint` and `npm run build` — both pass clean.

## 2026-07-27 — Education section

- Built `Education` (`src/components/sections/Education.tsx`) and `src/data/education.ts`: the CV's two entries (Bahrain Polytechnic ICT/Database Systems, GA Bootcamp). First pass reused the Experience section's scroll-linked timeline treatment — rejected on the "I don't want to repeat something in the website" principle, since Education and Experience would then look identical. A stat-callout alternative (big GPA number beside the degree text) was also rejected.
- Batool wrote the replacement herself: a "dossier"-style record card (bordered document with a header, a per-entry row showing index/category/institution/degree plus a date+GPA `dl`), which I then refined per feedback — removed the decorative "Verified learning path" footer text and the giant "AR" background watermark letters (kept the design otherwise), removed an unnecessary subtitle line under the header, bumped the date/GPA row from `text-xs` to `text-sm`, and added scroll-triggered reveal animation (Framer Motion `whileInView`, header/each entry/footer staggered by index) since the card was otherwise fully static.
- Verified with `npm run lint` and a `tsc -b --noEmit` type-check — both pass clean.

## 2026-07-27 — Contact section (final content section)

- Built `Contact` (`src/components/sections/Contact.tsx`) and `src/data/contact.ts`: static links (email, LinkedIn, GitHub — real URLs confirmed by Batool, since the CV only has them as hyperlinked text with no extractable href) beside a Formspree-backed form (name/email/message, native HTML5 `required`/`type="email"` validation, idle/submitting/success/error states).
- Form reads `VITE_FORMSPREE_ID` from the environment rather than hardcoding an endpoint — no Formspree account exists yet, so submitting without that env var set shows a "not configured yet, email me directly" message instead of firing a request at a placeholder ID. Documented the `.env.local` setup in README.
- `App.tsx`'s `PLACEHOLDER_SECTIONS` array (which existed solely to give Navbar's remaining nav items something to scroll to) is now empty with Contact built, so it and its rendering loop were deleted outright rather than left in as a dead no-op.
- This completes PLAN.md step 5 (all content sections). Steps 6 (responsive + reduced-motion pass) and 7 (verification) remain.
- Verified with `npm run lint` and a `tsc -b --noEmit` type-check — both pass clean.
- Batool created the real Formspree account and form (`https://formspree.io/f/mzdnywlp`); ID dropped into `.env.local` (gitignored, not committed). Confirmed working end-to-end — a real test submission arrived in her inbox.