## Karthik K — AI Engineer Portfolio

A premium dark bento-grid portfolio in the chosen Maximalist direction (purple/cyan accents on near-black, JetBrains Mono + Inter, animated mesh background). Built on the existing TanStack Start stack.

### Routes (file-based, SEO-friendly per page)

- `/` — Hero + featured bento (Work preview, GitHub stats, hackathon highlight)
- `/about` — Story, vision, AI+Full Stack focus
- `/projects` — All six projects in expanded bento grid
- `/experience` — Achievements, hackathons, certifications
- `/contact` — Form + direct links

A shared `Nav` + `Footer` lives in `__root.tsx`. Each leaf route gets its own `head()` (title, description, og:\*, canonical).

### Design tokens (src/styles.css)

Port direction tokens verbatim into oklch equivalents:

- background near-black, foreground white, muted zinc
- `--accent` purple (#a855f7), `--accent-secondary` cyan (#06b6d4)
- Glass card surface (white at 3% opacity), subtle white borders
- Keyframes: `mesh-drift`, `float`, `typing`, `blink`
- Inter + JetBrains Mono via Google Fonts

### Components

- `MeshBackground` — fixed animated radial gradient blob
- `Nav` — sticky, blurred, scroll progress bar underneath
- `Hero` — gradient headline, typing subline, dual CTAs
- `BentoGrid` — featured project + tech stack + GitHub stats + hackathon + secondary project tiles
- `ProjectCard` — image, tag chips, hover state, GitHub + live buttons
- `SkillsGrid` — categorized (Frontend, Backend, AI/ML, Databases, DevOps, Cloud, Tools)
- `AchievementsTimeline`
- `GithubStats` — embed shields.io / github-readme-stats SVGs for contribution graph, top languages, streak (no API key needed)
- `ContactForm` — name/email/message; submit logs to console (no backend yet)
- `Footer` — branding, socials, copyright

### Project content (recruiter-tuned copy)

AgroGuard AI · Face Recognition Attendance · SalesNova AI · MarkOne AI · PlacementOS · LabLink — each gets a tight 2-line description, tech stack chips, GitHub link to `karthikk20234119-cmd`, and a generated hero image (purple/cyan AI aesthetic).

### Generated images

Six project covers via `imagegen` (1200×800, fast model), saved to `src/assets/`. Plus one OG image for the homepage.

### Tech / animations

- Framer Motion for fade-up, stagger, hover lifts
- Scroll progress bar via `useScroll`
- Cursor glow via mousemove-tracked radial gradient
- Smooth scroll via `scroll-behavior: smooth`

### SEO

- Per-route `head()` with unique title/description/og
- Single H1 per page, semantic landmarks, alt text on all images
- JSON-LD `Person` schema in `__root.tsx`

### Out of scope (for this pass)

- No backend / Lovable Cloud (contact form is client-only; can add later)
- No light mode toggle (the design is dark-first; can add later if wanted)
- No actual resume PDF (placeholder download button until user uploads one)

### Deliverable

A polished, responsive, animated portfolio ready to share with recruiters, deployable as-is.
