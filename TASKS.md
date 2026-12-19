# TASKS.md

Mark an item done only when it is implemented **and** tested. Update after every phase.

## Phase 0: Inspect, plan, document (current)
- [x] Inspect workspace and confirm the three skills are installed
- [x] Scaffold Next.js 16 + TypeScript + Tailwind + ESLint with npm
- [x] Install `motion`, `lucide-react`, `clsx`, `tailwind-merge`
- [x] Create folder structure (`src/*`, `public/images|projects|resume`)
- [x] Write `CLAUDE.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_LOG.md`, `TASKS.md`, `DESIGN_SYSTEM.md`, `README.md`
- [ ] **Owner approves the plan, design direction and fonts**
- [ ] Owner supplies the information listed in `PROJECT_CONTEXT.md`

## Phase 1: Design system and site shell (implemented; browser review pending)
Skills used: `frontend-design`, `vercel-react-best-practices`. `web-design-guidelines` not used yet (see below).
- [x] Replace placeholder code (old pages, cards and sections removed; build error fixed by removing `new Date()`)
- [x] Tokens in `src/styles/globals.css` (owner colors, derived neutrals); contrast measured
- [x] Fonts via `next/font` (Archivo with width axis, Source Serif 4, IBM Plex Mono)
- [x] Theme: system default, toggle, inline script to avoid flash
- [x] Container, Section, PageHeader, Prose, Button, ButtonLink, TextLink, Tag, SpecList, TextField, TextAreaField, ProjectEntry
- [x] Responsive Header with mobile menu, skip link, Footer
- [x] `src/data`: profile, navigation, six projects (stacks owner-supplied; summaries are drafts)
- [x] `DESIGN_SYSTEM.md` rewritten to match the build
- [x] Lint, type-check, production build, served-HTML and compiled-CSS checks
- [ ] **Browser check** in light and dark, mobile and desktop (no browser tool was available this session)
- [ ] **`web-design-guidelines` audit** of the shell and components, then fixes
- [ ] Owner confirms fonts, the drawing-sheet direction, and the draft statement and project summaries
- [ ] Test the mobile menu, theme toggle and keyboard focus in a browser
- [ ] Remove `/design-system` and `PagePlaceholder` before deployment (Phase 7)

## Phase 2: Home (implemented; browser review pending)
Skills used: `frontend-design`, `vercel-react-best-practices` (from Phase 1 and applied here), `web-design-guidelines` (code audit, fixes applied).
- [x] Navigation: uppercase wordmark, seven links (Home, About, Projects, Expertise, Experience, Resume, Contact), theme toggle, sticky with thin bottom border; desktop links from `lg` up
- [x] Availability indicator built; **hidden until the owner supplies a status** (`profile.availability`)
- [x] Hero: label, headline and description from the brief, two buttons, "Download Resume" link, one staggered page-load reveal
- [x] Hero visual: architectural grid panel, request-path diagram, illustrative code fragment, metadata
- [x] Engineering overview strip
- [x] Selected projects: four alternating editorial layouts with number, category, stack, image placeholder and "View Case Study" link
- [x] Engineering capabilities: three technology groups from the brief
- [x] Final call to action
- [x] Minimal real page for each project at `/projects/[slug]` so "View Case Study" links work (full case studies are Phase 3)
- [x] `web-design-guidelines` audit of the home page and shell, with fixes
- [x] Lint, build, link check (every internal link on the home page returns 200)
- [ ] **Browser check** (desktop, tablet, mobile; light and dark). No browser tool was available. Headline wrapping at narrow widths and the hero visual layout are the main risks.
- [ ] Owner supplies GitHub repository URLs (the GitHub links render only when `repoUrl` is set)
- [ ] Owner supplies real project screenshots (placeholders show until `image` is set)
- [ ] Owner confirms: availability status, project categories and summaries, the hero diagram's request path
- [ ] Owner supplies `public/resume/resume.pdf` (the "Download Resume" link goes to the `/resume` page for now)

## Phase 3: About (implemented; browser review pending)
Skills used: `frontend-design`, `web-design-guidelines` (audit, one fix applied).
- [x] Hero: label, uppercase statement headline and introduction from the brief (`PageHeader` `statement` variant)
- [x] My background: factual prose and a facts list (BS Artificial Intelligence, FAST-NUCES, Karachi); no dates invented
- [x] Engineering philosophy: four numbered blocks
- [x] Areas of interest: seven items from the brief
- [x] Beyond development: structured list (PROCOM’26 AI Grand Prix, Robotics and Automation Society AI Division, Web Hunt, competitive programming)
- [x] Closing call to action (reuses `ContactCta`)
- [x] Lint, build, rendered-HTML and link checks; `web-design-guidelines` audit and fix
- [ ] **Browser check** (desktop, tablet, mobile; light and dark). Main risk: the long uppercase headline at narrow widths.
- [ ] Owner supplies, if wanted: role details and dates for PROCOM’26 and the Robotics and Automation Society AI Division, Web Hunt details, current academic year. None are shown until supplied.
- [ ] Owner confirms the background wording, which I wrote from the brief, and whether to keep "400+ LeetCode problems solved" (LeetCode badges are not shown, pending verification)

## Phase 4: Projects and case studies (implemented; browser review pending)
Skills used: `frontend-design`, `vercel-react-best-practices`, `web-design-guidelines` (audit, fixes applied).
- [x] Projects page: hero from the brief, category filters (All Projects, AI / ML, Full-Stack, Backend Systems, Deep Learning, Research) as real `?category=` links with counts
- [x] Alternating editorial project layouts (no card grid) with overview, problem, contribution, implementation highlights, stack, GitHub and live-demo slots, case-study link
- [x] Reusable case-study page for all six projects: introduction, problem, solution, system architecture, technical implementation, engineering challenges, results and learnings, gallery, Previous / Next / Back navigation
- [x] Architecture diagram component (layered, real markup, Draft tag until confirmed)
- [x] Labeled "To be added" placeholders for everything not supplied; nothing fabricated
- [x] Project data split into one typed file per project (`src/data/projects/`)
- [x] Lint, type-check, build, filter counts, all six case studies, Previous / Next wrap-around, link check
- [x] `web-design-guidelines` audit with fixes
- [ ] **Browser check** (desktop, tablet, mobile; light and dark). Main risks: alternating layout spacing, long category tags, architecture diagram at narrow widths.
- [ ] **Owner content** (each project, in `src/data/projects/<slug>.ts`, replace the `todo(...)` entries): why the problem mattered, what other approaches lacked, your contribution, engineering challenges, verified results, learnings
- [ ] Owner supplies GitHub repository URLs (`repoUrl`), live demo URLs if any (`liveUrl`), and real screenshots (`image`, `gallery[].src` under `public/projects/<slug>/`)
- [ ] Owner confirms the six draft architecture diagrams, then sets `status: "confirmed"` to remove the Draft tag
- [ ] Owner confirms the filter assignments (for example Deep Learning for the banking gateway and fake-job projects). The Research filter has no projects yet and shows an empty state.
- [ ] Known limitation: the first request to an unknown project URL returns 200 with the not-found page and `noindex`; later requests return 404 (Next.js 16 Cache Components behavior)
- [x] **Note:** the Projects *listing* page described above (alternating editorial layout, `ProjectFilters`/`ProjectShowcase`) was superseded by the Obsidian/Alabaster redesign in the phase below. The `/projects/[slug]` case studies described above are unchanged and still current.

## Phase 4.1: Projects listing page redesign (Obsidian/Alabaster) — implemented and browser-verified
Skills used: `frontend-design` (design-plan review before building), `web-design-guidelines` (not re-invoked this phase; the page reuses already-audited patterns from Home/About — flagged as a gap below).
- [x] Owner asked for a Swiss-editorial/bento redesign of `/projects` with specific hex colors, fonts and card styling. Investigation found that exact palette and font set already live on the site as the unwritten "Inverted Obsidian / Architectural Alabaster" system (Home, About) — not a new system. Flagged the conflict with the drawing-sheet system to the owner, who chose to extend Obsidian/Alabaster sitewide; documented both systems properly in `DESIGN_SYSTEM.md` and `CLAUDE.md` (they previously only documented the drawing-sheet system).
- [x] New hero (`ProjectsHero`): eyebrow + page index (from real nav data), two-line headline, telemetry strip (systems shipped, core domains derived from real filter data, architecture descriptor)
- [x] New control dock (`ProjectsControlDock`): sliding-glider category filters with real counts, live tech/title search, bento/ledger view switcher
- [x] New featured flagship card (`ProjectFlagshipCard`) for the unfiltered view, using the first `featured` project in data order; real stats only (layer count, stack size, disciplines) — no invented metrics
- [x] New bento cards (`ProjectBentoCard`) and index-ledger rows (`ProjectLedgerRow`), both built from the same filtered/searched list, with a bespoke per-project mini diagram (`ProjectMiniDiagram`) built from each project's real `architecture.layers` instead of a stock image or generic icon
- [x] GitHub/live links (`ProjectActionLinks`): real link when `repoUrl`/`liveUrl` is set, otherwise an honest disabled state — all six projects currently show the disabled state, since none have these URLs yet
- [x] New slide-over "system architecture dossier" drawer (`ProjectDossier`): 01 problem statement, 02 architecture & data flow, 03 engineering decisions & trade-offs, 04 measured impact & benchmarks, complete stack — all from real `CaseStudy` data, with "To be added" placeholders for fields still `todo(...)` (results/challenges/contribution for every project today). Esc/backdrop/close-button dismissal, focus moves to the close button on open and back to the trigger on close, link through to the full case study.
- [x] Removed the old `ProjectsBrowser`, `FilteredProjects`, `ProjectFilters`, `ProjectShowcase` sections/components from the import graph (nothing else referenced them) and replaced them with `FilteredProjectsExplorer` + `ProjectsExplorer`, keeping the existing Suspense-around-`searchParams` pattern Next.js 16 Cache Components requires.
- [x] Header's Obsidian "glass bar" now also applies on `/projects` (previously only `/` and `/about`)
- [x] Lint, `tsc --noEmit`, production build all pass
- [x] Verified with a headless-Chrome DevTools-protocol smoke test (no dependencies, script in the session scratchpad, not the repo): category filter counts and exclusions, live search filtering (confirmed with the correct React-controlled-input value setter), bento/ledger view switch, dossier open/close/focus-return/Escape, no console exceptions, no horizontal overflow at 1440px or 390px, both themes
- [ ] **Permission needed:** deleting the four now-unused files (`src/sections/ProjectsBrowser.tsx`, `src/sections/FilteredProjects.tsx`, `src/components/ProjectFilters.tsx`, `src/components/ProjectShowcase.tsx`) was blocked by the session's destructive-action classifier. They are dead code (nothing imports them) but still on disk.
- [ ] `web-design-guidelines` was not re-invoked for this specific page (it was invoked for Home and About when the underlying pattern was audited); worth a dedicated pass
- [ ] Rest-of-site migration to Obsidian/Alabaster (Skills, Experience, Resume, Contact, `/projects/[slug]` case studies, Footer) is still open, per the owner's "adopt sitewide" decision
- [ ] Owner's long-standing opens from Phase 4 above (repo/live URLs, screenshots, `todo(...)` content, draft-diagram confirmation) still apply — the dossier drawer surfaces them more visibly now via "To be added" notes
- [ ] Not verified: Safari/Firefox, a physical phone, screen readers (same gap as the rest of the site)

## Phase 5: Skills and Experience (implemented; browser review pending)
Skills used: `frontend-design`, `web-design-guidelines` (audit, one fix applied).
- [x] Skills & expertise page: your headline and description, five numbered domains with compact labels and a one-line description each, no percentage bars
- [x] Evidence from project data: a label is accent-marked when a project stack on this site names it (20 skills today); each domain lists the projects it was applied in, with links
- [x] Experience & leadership page: headline from the brief; Technical Experience, Leadership & Activities (PROCOM’26 AI Grand Prix, Robotics and Automation Society) and Achievements
- [x] Reusable timeline entry (period column, organization, position, summary, responsibilities, technologies, contributions)
- [x] Nothing invented: missing dates, responsibilities and contributions show labeled "To be added" notes
- [x] Lint, type-check, build, served-page checks (accent set matches an independent calculation from the project stacks)
- [x] `web-design-guidelines` audit with fix (`translate="no"` on technology labels)
- [ ] **Browser check** (desktop, tablet, mobile; light and dark)
- [x] PyTorch added (confirmed by the resume and the ZeroController project)
- [ ] Review the skills lists once more against "can I explain this in an interview" (NumPy, Pandas, TensorFlow, Computer Vision, Redis, Model Evaluation, Feature Engineering and others have no project on the site yet)
- [x] Technical experience supplied through the resume (Bank Alfalah, freelance, teaching assistant); see Phase 6
- [ ] Leadership dates are still missing (responsibilities and contributions came from the resume). Entries cannot be ordered chronologically until dates exist.
- [ ] **Verify the LeetCode figures** ("400+ problems solved", "Six badges") before publishing; they are shown as stated and flagged in `src/data/experience.ts`. No LeetCode link is shown until a profile URL is supplied.
- [ ] Decide whether the home page capability preview (`src/data/expertise.ts`, from the Phase 2 brief) should be generated from the skills data so the two lists cannot drift

## Phase 6: Resume and Contact (implemented; partly reviewed in a browser)
Skills used: `frontend-design`, `web-design-guidelines` (audit, two fixes applied).
- [x] Resume page: headline from the brief, prominent Download Resume button, professional introduction, education, technical skills, projects, experience, leadership, achievements, document-style PDF preview
- [x] The real PDF is served at `/resume/resume.pdf` (copied from the file the owner attached; text verified identical). It is a PDF, not an image; the download button and the preview appear only when the file exists.
- [x] Contact page: label, headline and description from the brief; Email, LinkedIn, GitHub (real links) and Location; form with name, email, subject and message; closing statement
- [x] Contact form: server-side validation, inline errors with focus on the first one, pending state, success only when the mail provider confirms delivery, honest "not set up" and failure states, honeypot, `<noscript>` notice
- [x] Mail goes through Resend's REST API only when `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set (see `.env.example` and the README); nothing is sent or faked otherwise
- [x] Owner facts from the resume applied: contact details, technical experience (Bank Alfalah, freelance, teaching assistant), leadership details, PyTorch added to skills
- [x] Footer now shows LinkedIn, GitHub and Email
- [x] Tested: unit test of validation and sending (mock provider), end-to-end form test in headless Chrome against a local mock mail server (empty submit, provider failure, success), unconfigured state, `/resume/resume.pdf` served as `application/pdf`
- [x] First real visual check: screenshots of all eight pages in light, dark and 390px mobile; no horizontal overflow and no console errors on any of them
- [ ] **Configure the mail provider** in your hosting settings or `.env.local`: `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Until then the form shows "not set up" and the page tells visitors to email you. With Resend's default sender (`onboarding@resend.dev`) mail is delivered only to the Resend account owner's address; verify a domain to change that. Then send one real test message.
- [ ] **Owner decisions needed (conflicts between earlier briefs and the resume):**
  - Fake Job Posting Prediction: the Phase 1 stack says Keras and Docker; the resume says Python, Flask, React.js, Scikit-Learn, TF-IDF, SMOTE (no Keras, no Docker). Not changed on the site yet.
  - Robotics and Automation Society: the brief says "AI Division Leadership"; the resume says "Head, Robotics & Automation Society". The brief's wording is on the site.
  - Is the resume's "Hospital Management System" the same project as the site's "Smart Healthcare Management System"? They are listed separately.
  - Redis is in the skills page but not in the resume. Keep only if you can explain it.
- [ ] **Resume facts not yet used on the site** (your call): the AI Grand Prix Competition Platform and ZeroController projects (not on the Projects page), the Bank Alfalah context and the figures (5,000 examples, eval loss 0.1885, perplexity 1.2074) in the Secure AI Banking Gateway case study, the 94% accuracy on 18K+ listings for the fake-job case study, and "final-year student, Aug 2023 – May 2027" in About.
- [ ] **Privacy:** the downloadable PDF contains your phone number. The site pages do not show it. Remove it from the PDF if you do not want it public.
- [ ] Browser-check the PDF preview in a normal browser (headless Chrome shows a black frame because it does not render PDFs)
- [ ] Known limitations: with JavaScript disabled a submit gives no visible result (a notice says so); there is no rate limiting beyond validation and the honeypot

## Phase 7: Interactions and responsiveness (implemented and browser-verified)
Skills used: `frontend-design`'s system (no new visual style), `web-design-guidelines` (audit, one fix applied).
- [x] Checked every page at 1440, 768 and 390px (11 routes including an unknown URL): no horizontal overflow, no clipped text, no unreadable text, one `h1` per page, no console errors
- [x] Fixed the layout bugs the audit found (see the log): case-study title overflow, uppercase section titles overflowing the title column, project navigation clipping at tablet width, label clipping on mobile, undersized tap targets
- [x] Responsive navigation: link row from `lg` (1024px) up, menu button below it, verified at 1440, 768 and 390
- [x] Mobile menu: opens below the header with 7 links, Escape closes it, focus returns to the menu button, choosing a link navigates and closes it, current page marked, `overscroll-behavior: contain`
- [x] Theme switching: follows the system preference, toggle switches to the exact dark palette, one icon shows, choice persists across pages and reloads
- [x] Project filters: all five filters give the right counts, URL and active chip; Research shows its empty state; All Projects restores the list
- [x] Project navigation: Next, Previous, wrap-around from the first project, Back to All Projects
- [x] Hover states: primary and secondary buttons, nav links, theme toggle, filter chips, text links, project case-study links, footer links all change on hover
- [x] Form validation re-tested at 768 and 390px (empty submit, provider failure, success)
- [x] Keyboard: skip link appears and moves focus to main; every Tab stop on the home page has a visible focus ring; no focused element sits under the sticky header; the mobile menu works with Tab, Enter and Escape
- [x] Animations: page fade on every route change, scroll-driven section reveals (CSS only, transform and opacity), one staggered hero reveal; reduced motion removes the scroll reveal and shortens the rest
- [x] Automated browser checks: 62 interaction checks pass on the final build (scripts are in the session scratchpad, not the repo)
- [ ] Not verified in a real browser by me: Safari and Firefox (scroll-driven reveals need `animation-timeline`; browsers without it show the content with no animation), a physical phone, screen readers
- [ ] The Resume page PDF preview (headless Chrome cannot render PDFs)
- [ ] Decide whether to move the browser test scripts into the repo (for example `scripts/`) so they survive the session; they currently depend on a local Chrome install

## Phase 4.2: Sitewide color-theme change (orange on near-black) — implemented and verified
- [x] Owner asked for portfolio color-theme recommendations ("not AI-generated, senior-designer feel"). Gave 4 distinct directions (Cobalt Systems, Amber Signal, Ink & Vellum, Violet Circuit); owner picked Cobalt Systems.
- [x] Began implementing Cobalt Systems (blue), then the owner supplied a reference image (a "TG" brand mark: vivid orange on near-black/white) and asked to use that instead. Switched mid-implementation to an orange-on-near-black identity derived from the reference.
- [x] Updated both coexisting systems' color tokens together, so the whole site now shares one identity: `--background`/`--foreground`/`--accent`/`--on-accent` in `src/styles/globals.css` (governs Skills, Experience, Resume, Contact, case studies, Footer) and the `--ob-*` tokens (governs Home, About, Projects), including the About page's deeper-dark variant.
- [x] Found and fixed glow/shadow colors that were hardcoded as raw `rgba(20,158,126,...)` (emerald) in component class strings rather than driven by the CSS variables — these would have stayed green otherwise. Fixed in `CornerBrackets.tsx`, `SystemBlueprint.tsx`, `Capabilities.tsx`, `ProjectFlagshipCard.tsx`, `AboutCtaBanner.tsx`, `ContactCta.tsx`, `EngineeringOverview.tsx`, `Hero.tsx`, `HeroPortrait.tsx`, `AboutHero.tsx`.
- [x] Updated non-CSS color literals: `app/opengraph-image.tsx` (social share image), `app/layout.tsx` (browser theme-color meta), `app/design-system/page.tsx` (dev-only token reference table).
- [x] New palette, both themes, contrast-checked (all pairs pass WCAG AA): light bg `#F7F5F2` / text `#141414` / accent `#C23D06`; dark bg `#0A0A0A` / text `#F5F5F3` / accent `#F2600C`. Full token tables in `DESIGN_SYSTEM.md`.
- [x] Updated stale "teal"/"emerald" wording in `PROJECT_CONTEXT.md`, `CLAUDE.md` and code comments (`CtaGlow.tsx`, `ObsidianPage.tsx`, `CornerBrackets.tsx`, `HeroPortrait.tsx`) to match.
- [x] Verified: `npm run lint`, `npx tsc --noEmit`, `npm run build` all pass. Headless-Chrome screenshots of Home, About, Projects, Skills and Contact in both light and dark confirmed the new palette renders consistently sitewide with no console errors and no horizontal overflow.
- [ ] Owner has not yet confirmed the exact orange hex sampled from their reference image is a close enough match (I estimated it visually; I did not have pixel-level color-picker access to the supplied image).

## Expertise page redesign, phase 1 of 2
- [x] `/skills` rebuilt on Obsidian/Alabaster (hero, telemetry, legend, five sticky domain sections, applied-in links); verified in headless Chrome
- [x] Phase 2 of 2: project filter matrix, technology inspector, project brief modal on the real contact action (verified in headless Chrome; a real successful send not tested)
- [ ] Bottom floating nav from the brief does not exist; owner to confirm whether one is wanted

## Phase 8: Testing, optimization, deployment prep
- [ ] Full audit with `web-design-guidelines` across all pages
- [ ] Performance review with `vercel-react-best-practices` (images, fonts, bundle, client components)
- [ ] Metadata, Open Graph, `sitemap`, `robots`, favicon
- [ ] Every link and button verified working
- [ ] Production build passes, deployment notes in `README.md`

## Home page: "warm editorial" redesign (owner-supplied reference file)
- [x] Full port of the owner's `homepage.html` reference: nav (scroll-stuck state, mobile menu), hero (line-reveal headline, spotlight, portrait with floating tags), overview strip, tech ticker, capabilities (dark feature card + two light cards), dark contact section with copy-email, footer — all scoped under its own stylesheet so it can't affect any other page
- [x] All copy/links wired to real data (`profile`, `home`, `expertise`) — no placeholder names, fake socials, or stock photos
- [x] Fixed a CSS specificity bug that made two buttons' text invisible (see `DEVELOPMENT_LOG.md`)
- [x] Verified: lint, tsc, build all pass; headless Chrome at 1440 / 1120 (exact breakpoint) / 820 / 390px, no console errors, no network failures
- [ ] Owner to confirm: the "Available for / Opportunities & collaboration" status (now also visible on other pages' nav), and whether a projects showcase should be added back to the home page (the reference design doesn't have one)
- [x] The other pages now use the home page's palette and type (see "Sitewide warm editorial theme" below)

## Sitewide warm editorial theme (owner request: home page colors on every page)
- [x] One palette and type system sitewide: paper `#FBF6EE`, ink `#1B1512`, terracotta accent (`#B0451F` for text/fills, passes 4.5:1); Fraunces headings, Inter body, JetBrains Mono labels. Both older token sets (`--background`… and `--ob-*`) remapped, so every page changed without per-page rewrites
- [x] Dark mode and the theme toggle removed (the home design is light-only); theme script pins `data-theme="light"`
- [x] Home nav and footer are now the shared site header/footer on every page (active-page marker, mobile menu closes on navigation)
- [x] One heading rule sitewide (Fraunces, sentence case) replaces the older all-caps sans/Archivo headings
- [x] Buttons (pill), form fields (rounded, focus ring), tags and the shared `PageHeader` (warm glow + paper grid, pill label) restyled; Experience and Resume headers gained a one-line factual lead
- [x] Leftover green glows recoloured; Skills legend "Emerald border" renamed "Accent border"; contact detail list wraps instead of overflowing at 320–360px; phone nav fits at 320–430px
- [x] Verified: lint, tsc, build pass; headless Chrome on all pages at 320/360/390/768/1024/1440px: zero horizontal overflow, nav on one row, no console errors; screenshots reviewed at 1440 and 390
- [ ] Not verified: Safari, Firefox, real phones
- [ ] `/design-system` page still lists the old token values; `DESIGN_SYSTEM.md` needs rewriting for the single system
- [ ] Unused code left in place: `MainNav`, `ThemeToggle`, old home sections (`Hero`, `HeroPortrait`, `Capabilities`, `EngineeringOverview`, `FeaturedProjects`, `ProjectPreview`, `HeroSignals`), unused font exports in `src/lib/fonts.ts`

## Experience page "engineering log" + dark sitewide footer (owner-supplied reference)
- [x] `/experience` rebuilt from the owner's reference layout (hero with log index card, stat strip, timeline with filling rail, scope-of-work grid, working method, three case-study links, dark closing). Every fact comes from `src/data` (experience, resume, about, expertise, projects); the reference's sample bullets, dates and "A.K" branding were not used. It also adds the real roles the reference left out (Bank Alfalah, freelance, TA)
- [x] Leadership entries show "Dates to be added" (no dates supplied); chips are marked in accent when the technology appears in a project's stack
- [x] Dark four-column footer on every page (brand, pages, resources, contact; clicking the email copies it with a toast, mailto fallback)
- [x] Expertise group descriptions moved into `src/data/expertise.ts` (shared by home and Experience)
- [x] Verified: lint, tsc, build; no horizontal overflow on any page at 320–1440px; screenshots at 1440 and 390
- [ ] Old `.he-footer` CSS and `ExperienceSections` remain (the latter is still used by `/resume`)

## Contact page redesign (owner-supplied reference)
- [x] `/contact` rebuilt from the owner's layout: hero with highlighted headline, direct-channel cards (copy email), response-time and location cards, floating-tag form card, four-step process strip, FAQ (native `<details>`), closing card. Site colors (`--ob-*`), wrapped in `ObsidianPage`
- [x] Form keeps the real server action: success only when the mail provider accepts; server validation errors shown per field; "not set up yet" notice while `RESEND_API_KEY`/`CONTACT_TO_EMAIL` are missing; honeypot kept. The topic dropdown fills the server's `subject` field
- [x] Removed from the reference: the fake timed "Message sent" toast, `/privacy` links (no such page), placeholder `example.com` email, "Remote friendly" tag and "available worldwide" line
- [ ] Owner to confirm the FAQ answers. I rewrote two of them to avoid claims I couldn't verify: the reference's "2–4 weeks / 6–10 weeks" timelines and "I regularly work with international teams"
- [x] Verified: lint, tsc, build; no overflow 320–1440px; contact cards never clipped (two-line wrap only at 320px); floating tags never cover form controls

## About page redesign (owner-supplied reference)
- [x] `/about` rebuilt from the owner's layout: hero with portrait card, facts and floating tags; stats; story with pull quote; principles; journey timeline; toolkit; education and leadership cards; closing card. Reuses `contact-page.css` plus `about-page.css`; site colors; real portrait
- [x] All figures from data: projects (6), roles (3), technologies (count from `skills.ts`), LeetCode 400+. The reference's "25+ projects / 3+ years / 12+ technologies", 2022–2024 timeline, "Computer Science & Engineering", hobbies, invented beliefs and the made-up quote were replaced with resume and `about.ts` content (the quote is the owner's own About headline)
- [x] Verified: lint, tsc, build; no overflow 320–1440px; headline in three lines at 1280–1920px; screenshots at 1440 and 390
- [ ] Old About sections (`AboutHero`, `AboutBackground`, `EngineeringPhilosophy`, `AreasOfInterest`, `BeyondDevelopment`) are no longer rendered; `AboutCtaBanner` is still used by Projects/Skills

## Projects page redesign (owner-supplied reference)
- [x] `/projects` rebuilt from the owner's layout: hero with stacked frames, featured project, filterable grid (empty state), three-phase process, closing card. New `ProjectsGrid` (client filter) and `ProjectFlowShot` (window showing a project's real architecture layers, standing in for screenshots)
- [x] Real content only: the reference's seven sample projects, "42% / 120ms / 3×" metrics, "Live in production" and `#` Live/Code links were replaced by the six real projects; featured metrics are the Bank Alfalah resume figures (5,000 examples, eval loss 0.1885, perplexity 1.2074); Code/Live links show only when `repoUrl`/`liveUrl` are set (none yet)
- [x] Verified: lint, tsc, build; no overflow 320–1920px; card diagrams never clipped mid-line; headline in two lines on desktop
- [ ] The `?category=` URL filter from the old page is gone (filtering is client state now); old `ProjectsHero`, `ProjectsExplorer`, `FilteredProjectsExplorer` and the bento/ledger/dossier components are no longer rendered
- [ ] Real screenshots would replace the architecture windows once the owner supplies them

## Expertise page redesign (owner-supplied reference)
- [x] `/skills` rebuilt from the owner's layout: hero with photo frames and stats, four service bands with the reference's Unsplash photos (owner asked for the same images; `images.unsplash.com` allowed in `next.config.ts`), capabilities grid, three-column toolkit, working-style card, closing card
- [x] Real figures only: technologies counted from `skills.ts` (the reference said "15+"), 4 disciplines, 6 projects ("2+ years building" removed). Chips, "What you get" items and capability lines limited to resume-backed work (no GraphQL, GitHub Actions, CI/CD pipelines, monitoring or zero-downtime claims; "Deployment & DevOps" renamed "Deployment & Delivery")
- [x] Verified: lint, tsc, build; no overflow 320–1920px; stat labels fit and align
- [ ] The previous Expertise features (project-to-stack dependency matrix, technology inspector, sticky domain sections) are no longer rendered; their components remain in the repo
- [ ] Stock photos are hotlinked from Unsplash; download them into `public/` before launch if you'd rather not depend on Unsplash's CDN

## Experience page redesign, version 2 (owner-supplied reference "exprence page (2)")
- [x] `/experience` rebuilt again from the owner's new layout: hero with photo frames (the reference's Unsplash images) and stats, big-year timeline cards, education and leadership panels, toolkit strip, closing card. Replaces the earlier "engineering log" version
- [x] Real content only: the reference's "Two years of building / 2+ years / 8+ projects", invented 2023–2025 roles, BS Computer Science 2021–2025, Coursera/Meta certificates, open-source contributions and CI/CD were replaced with the resume's three roles (Bank Alfalah, Freelance, FAST-NUCES TA), the BS AI (Aug 2023 – May 2027), leadership and achievements. Headline changed to "Learning by building. Shipping for real."; first card says "Most recent" (not "Currently here": the internship ended Jul 2026)
- [x] Verified: lint, tsc, build; no overflow 320–1920px; screenshots at 1440 and 390
- [ ] `src/styles/experience-log.css` (the previous version) is no longer imported

## Admin panel + MongoDB backend (owner request)
- [x] Separate `backend/` project (Express 5, TypeScript, Mongoose, zod): sections and projects in MongoDB, strict validation mirroring `src/data`, single admin login (bcrypt hash + JWT, rate-limited), CORS to the site, helmet, on-demand site refresh after every save
- [x] Site reads all content through `getSiteContent()` (`src/lib/content.ts`, `"use cache"` + `cacheTag("content")`); falls back to `src/data` when the backend is unset or down (fallback cached only briefly, so edits come back within a minute). `/api/revalidate` refreshes the site (secret header)
- [x] Every page, the layout (header, footer, metadata), sitemap and OG image read live content; the home headline now comes from `home.hero.headline`
- [x] Admin panel at `/admin` (noindex, hidden from robots): sign in, edit every section with generated forms (lists add/remove/reorder, optional fields, "To be added" placeholders), create/edit/delete/reorder projects, field-level error messages, saved/refresh status
- [x] Projects added after the build render on first request (case study behind Suspense; header/footer URL reads moved behind Suspense)
- [x] Verified: backend smoke test (26 checks, in-memory MongoDB 6.0); browser end-to-end (10 checks: login, wrong password, edit headline → live site, invalid email rejected, create project → its page and the Projects list); backend-down fallback and automatic recovery (~60 s); static build without a backend; lint, tsc, build; no overflow on any page
- [ ] Owner: create a MongoDB Atlas database, fill `backend/.env` and the site's `.env.local`, run `npm run content:export` and `npm run seed` (see `backend/README.md`), and host the backend
- [ ] Not yet editable: design copy kept in page code (page headlines such as "Software that ships.", process steps, Contact FAQ, Expertise services/capabilities); image uploads (images are paths under `public/`)
- [ ] Unknown project slugs return status 200 with the not-found page (streamed route, status can't change after streaming starts)

## Case study page redesign (owner-supplied reference)
- [x] `/projects/[slug]` rebuilt from the owner's layout: breadcrumb, hero (title with underline, fact pills, summary, architecture window or project image, floating tags), numbered phases (problem, solution, technical approach with architecture + implementation, challenges, gallery), sticky sidebar (at a glance, stack, links, CTA), results section, closing card with previous/next project
- [x] All content from each project's data (editable in /admin); the reference's sample project "JazaPay", interview quote, 32%/2 taps/8 businesses/0.9s metrics, timeline and example.com links were not used. Owner-missing details show "To be added"; Visit Site / Source Code appear only when `liveUrl` / `repoUrl` are set
- [x] Verified: lint, tsc, build; all six case studies at 390 and 1440px (no overflow, floating tags never cover the diagram); no console errors
- [ ] Owner: fill in the "To be added" parts (why it mattered, alternatives, contribution, challenges, results, learnings) and screenshots, now possible from /admin → Projects

## Landing page content editing (2026-12-19)
- [x] Move home-page hero actions and metadata labels, overview copy, ticker heading, capability section copy and contact labels/actions into the editable Home section.
- [x] Update strict backend validation and the generated seed; adapt older Home records in both the site and admin editor so existing content remains usable.
- [x] Keep section emphasis configurable, derive capability/portrait labels from site data, and remove the unverified response-time claim.
- [x] Verify lint, frontend/backend type checks, production build, seed validation and legacy-content merging; browser-check desktop and mobile layouts for horizontal overflow.
- [ ] Investigate the Next.js development-only instant-navigation insight; it also appears on other routes using `getSiteContent()`.
- [ ] Recheck on Safari/Firefox, physical mobile devices and screen readers.
