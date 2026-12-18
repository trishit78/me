# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site for Trishit Bhowmik. Next.js 15 (App Router, Turbopack), React 19, Tailwind CSS v4, TypeScript, next-themes, Phosphor icons. Deployed on Netlify; the Next.js version (15.5.29) was pinned for Netlify compatibility, so do not upgrade it. There is no test suite.

## Commands

- `npm run dev`: dev server (Turbopack) at http://localhost:3000
- `npm run build`: production build (Turbopack). This is also the only type check.
- `npm run lint`: ESLint (flat config extending `next/core-web-vitals` + `next/typescript`)

## Branches

There are three lines of work. Check `git branch --show-current` first, because the architecture differs between them.

| Branch | Commit | Direction |
|---|---|---|
| `main` | `b5e3b89` | The original site, deployed. Editorial serif look: Fraunces, Lexend and Geist Mono, amber accent, film grain, rounded cards. |
| `design1` | `0b815de` "Redesign developer portfolio" | Dark-first engineering look: Geist, Instrument Serif and Geist Mono, olive/lime accent, background grid. A single page plus `/resume`. |
| `design2` | `c5abdda` "Build illustrated portfolio and project notebook" | Light, Notion-like notebook look: Inter and Geist Mono, blue accent, pastel "tones" with ink illustrations. Adds MDX project write-ups at `/projects/[slug]`. |

`design1` and `design2` both branch from `main` and are alternatives to each other. Neither is merged. Don't carry code from one into the other unless asked.

### Shared conventions (all branches)

- **Content lives in `data/content.ts`.** `app/page.tsx` is a server component that maps over it. To change what the site says, edit the data file. Images live in `public/`.
- **Featured projects** carry `flow` (ordered request steps) and `stores`. `SystemDiagram` renders these as the architecture view. Keep them technically accurate and never invent metrics.
- **Theming**: tokens are CSS variables in `app/globals.css` and are exposed to Tailwind through `@theme inline` (`bg-surface`, `text-muted`, `border-line`, `text-accent`, `ease-out-soft`, …). Use these tokens rather than raw colors.
- **Progressive enhancement**: content must stay visible without JS, and `prefers-reduced-motion` must be honored.
- Metadata in `app/layout.tsx` builds absolute URLs from `NEXT_PUBLIC_SITE_URL`.
- Path alias `@/*` maps to the repo root.

### `main`

- One page with sections `#top`, `#work`, `#projects`, `#stack`, `#about` and `#contact`. The ids are duplicated in the `links` array in `components/Nav.tsx`, so keep both in sync.
- `<Reveal delay={ms}>` reveals content on scroll. Its CSS only applies under `.js [data-reveal]`, and the `js` class comes from an inline script in `layout.tsx`.
- `.dark` class theme. Component classes (`card`, `btn`, `btn-primary`, `eyebrow`, `heading-1/2/3`, `link`) are in the `@layer components` block of `globals.css`.
- Other client components: `LiveConsole` (hero log), `TaglineReveal`, `ThemeToggle` and `CopyEmail`.

### `design1`

- Section ids come from a `sections` constant in `data/content.ts`, which `Nav` and `page.tsx` both read. Don't hard-code ids.
- Dark is the default (`:root`) and light is the `.light` class, which is the inverse of `main`. Layout tokens are `--shell`, `--gutter`, `--section-space` and `--nav-height`. Styling is mostly semantic classes in `globals.css` (`shell`, `section`, `split-section`, …) rather than Tailwind utilities.
- `SystemDiagram` plus `components/useTrace.ts` drive an animated, replayable request trace. It pauses out of view and is disabled under reduced motion. `FlowStep` gains `parallel` and `detail`, and `Project` gains `storeNotes` and `preview`.
- `StackIcon` maps technology names to `simple-icons` logos, with Phosphor fallbacks. Add an entry there when adding a stack item.
- `/resume` is generated from `data/content.ts` and has a print button (`app/resume/PrintResume.tsx`). `profile.resume` points to it. `TaglineReveal` was removed.

### `design2`

- `sections` in `data/content.ts` is an array of `{ id, title }` that drives the nav links. Projects have a `cover` (`src` from `public/ink/*.svg`, a pastel `tone`, a `motif`). The combined `projects` list feeds the gallery.
- `.dark` class theme. `[data-tone]` sets `--wash` from the pastel palette. Fonts are Inter and Geist Mono only.
- **Project documents**: `content/projects/<slug>.mdx` (front matter `status: draft|published`, optional `updated: "YYYY-MM-DD"`). They are compiled server-side by `lib/mdx.ts` and loaded by `lib/projects.ts`. They render at `app/projects/[slug]/page.tsx` with the components in `components/docs/`. Drafts are viewable only in `npm run dev`. Only published documents appear on the homepage, in prev/next navigation and in `app/sitemap.ts`. The filename must match a project `slug`. Start from `content/templates/project-template.mdx`. **`PROJECT-DOCS-GUIDE.md` is the authoritative how-to** for the available MDX blocks and the publishing steps.
- `StackIcon` maps technologies to `simple-icons`, with Phosphor fallbacks (`fallbacks` map). Add an entry when adding a stack item.
- `/resume` (`app/resume/page.tsx` + `resume.css`) is a hand-written résumé whose experience entries are hard-coded in the page, not read from `data/content.ts`. It links the PDF at `profile.resumePdf` (`public/Trishit_Bhowmik.pdf`). Keep both in step when experience changes.
