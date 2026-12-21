# CLAUDE.md

## Overview

Trishit Bhowmik’s portfolio runs on Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, and Turbopack. The illustrated portfolio and project notebook are on `main`, which Netlify deploys to [trishit.netlify.app](https://trishit.netlify.app). Next.js is pinned to `15.5.29` for Netlify compatibility.

`design1` and `design2` preserve earlier design work. Check `git branch --show-current` before editing and use the guidance below for `main`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the locked dependencies. |
| `npm run dev` | Start the development server at `http://localhost:3000`. |
| `npm run lint` | Run ESLint with the Next.js and TypeScript rules. |
| `npm run build` | Build production output and check types. |
| `npm run start` | Serve the production build locally. |

The repository has no automated test suite. For site changes, run lint and build, then check the affected pages in a production preview. Use development to view drafts.

## Portfolio architecture

- [data/content.ts](data/content.ts) holds the profile, experience, navigation sections, projects, and technology stack. [app/page.tsx](app/page.tsx) renders the homepage on the server. Keep section IDs in sync with the `sections` list that feeds the navigation.
- `featured` and `workshop` feed the combined `projects` list. Give each project a stable lowercase slug. A `cover` supplies artwork, tone, and motif. The project’s `flow` and `stores` drive `SystemDiagram`, which passes step data to `DiagramReplay` for accessible replay.
- `LiveConsole` supplies the interactive notebook pages to `Workspace`. `GalleryViews` manages the gallery and list views. Keep core portfolio content server-rendered and honor `prefers-reduced-motion` for animations.
- [app/globals.css](app/globals.css) defines the font, color, spacing, and theme tokens. The site uses Inter and Geist Mono with a `.dark` class and a pastel `data-tone` palette. Use existing tokens for new styles. [app/documents.css](app/documents.css) defines the reading layout and contents navigation.
- Assets live in [`public/`](public/). Use `next/image` with intrinsic dimensions for project images. The `@/*` import alias resolves from the repository root.

## Project write-ups

Use [PROJECT-DOCS-GUIDE.md](PROJECT-DOCS-GUIDE.md) for authoring blocks and start from [the project template](content/templates/project-template.mdx). Each document lives at `content/projects/<slug>.mdx` and must match a project record in `data/content.ts`. `lib/projects.ts` reads and validates front matter. `lib/mdx.ts` compiles repository-owned MDX on the server, assigns heading anchors, and calculates reading time. The route and layout live in `app/projects/[slug]/page.tsx` and `components/docs/`.

- Set `status: draft` to preview a route and its **Read notes** link with `npm run dev`. Set `status: published` when the write-up is ready for the production route, gallery links, article navigation, and sitemap. Use a quoted `updated: "YYYY-MM-DD"` for the date of a substantive revision.
- Keep project behavior grounded in its source repository. Link the reference revision where helpful and describe verified implementation and current limitations.
- Store editable architecture scenes and matching previews at `public/<slug>/architecture.excalidraw` and `public/<slug>/architecture.png`. Give the inline preview meaningful alt text and link to the editable scene. Use `SystemDiagram` for the separate replayable flow.

## Résumé, metadata, and deployment

- `currentEmployment` in [data/content.ts](data/content.ts) supplies the current employer, title, and dates to the homepage and web résumé. [app/resume/page.tsx](app/resume/page.tsx) also contains résumé-specific history and achievements. Keep the current employment details aligned with the downloadable `public/Trishit_Bhowmik.pdf`.
- [lib/site.ts](lib/site.ts) resolves the site origin from `NEXT_PUBLIC_SITE_URL`, then Netlify’s `URL`, then the production domain. [netlify.toml](netlify.toml) sets the public origin for Netlify builds. Use `siteUrl` for absolute links and keep canonical and social URLs on the production domain.
- `app/robots.ts` advertises `app/sitemap.ts`, which lists the homepage, résumé, and published write-ups. `app/opengraph-image.tsx` generates the 1200 × 630 social preview. The homepage emits `Person` and `WebSite` JSON-LD. Published write-ups emit `TechArticle` JSON-LD linked to the same author ID from `lib/site.ts`.
- For publishing changes, verify the homepage and résumé canonicals, `robots.txt`, `sitemap.xml`, the social preview, and the affected project routes after deployment. A production draft URL returns 404.
