# NUOVO — Module 07: Projects Portfolio

Incremental module for your existing Next.js project, incorporating the shared header, typography and SEO configuration.

## Installation

Extract this ZIP directly into the existing `nuovo-construction` project and merge folders. It fills the existing /projects and /projects/[slug] directories. Replace the sitemap if it contains only Home and About; if you added other valid URLs, keep them and add /projects. No new dependency required.

## Features

- Responsive editorial concept gallery, five category filter controls with accessible selected state, four generated images.
- Individual detail pages with unique concept narratives, design highlights, related concepts and inquiry links.
- GSAP entrance and filter animations, respecting reduced-motion preferences.
- Central project data in `src/data/projects.ts`.
- Async dynamic route parameters and generateStaticParams; no incompatible dynamicParams export while Cache Components is enabled.
- Unique metadata, canonical URL, Open Graph/Twitter images, CollectionPage, ItemList, WebPage and BreadcrumbList JSON-LD.
- The main Projects page appears in the sitemap. Individual concept details intentionally remain noindex and outside the sitemap until actual project details/photos are provided and validated.

All four designs and visuals are generated concepts, not real NUOVO completed projects. No invented client names, budgets, locations, dates or completion claims. Replace concepts with confirmed completed projects before presenting them as actual work.

## Routes

- /projects
- /projects/the-modern-residence
- /projects/the-sculpted-interior
- /projects/the-renewed-living-space
- /projects/the-private-courtyard

The contact CTA links to /contact, which is part of the upcoming contact module.

## Verify locally

```powershell
npx tsc --noEmit
npx eslint .
npm run build
npm run dev
```

Open http://localhost:3000/projects and test each filter and concept detail. Check an invalid slug returns not found, and inspect /sitemap.xml. Test desktop and mobile. Images, data references and archive integrity were verified here. The complete local Next.js project is not accessible, so compilation and browser testing remain necessary.

## Git

```powershell
git status
git add .
git commit -m "Build NUOVO animated project portfolio and concept detail pages"
git push origin main
```
