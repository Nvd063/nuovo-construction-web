# NUOVO — Module 09: Global animated footer

## Install
Extract the ZIP into the existing project root and merge directories. The previous Home, About, Projects, Contact and email API files are unchanged. No new npm dependencies or generated photo is needed: the existing official NUOVO logo is reused.

Edit your EXISTING `src/app/layout.tsx` and add:
```tsx
import Footer from "@/components/layout/Footer";
```

Immediately after the existing `</main>` and before the ContactDock/Suspense block, inside SmoothScroll, add:
```tsx
<Footer />
```
Keep the existing header, SEO schema, fonts, preloader and ContactDock.

## Features
- Accessible, server-rendered footer content and internal navigation.
- Seven service-specific inquiry links (single A+ Constructions Services option).
- Pre-filled WhatsApp and mailto links from the existing Module 08 config.
- Click-to-call, project inquiry CTA, back-to-top anchor.
- GSAP scroll entrance and responsive layouts, reduced-motion support.
- No fabricated social links, locations, policies or extra owner names.
- Existing contact API continues to handle automated Gmail inquiries; direct WhatsApp/mailto links open the respective app.

The footer uses the existing logo at public/images/brand/nuovo-logo.webp and the existing main-content ID from root layout. If you already customized your root structure, place Footer outside main but within the global scroll provider.

## Verify
```powershell
npx eslint .
npx tsc --noEmit
npm run build
npm run dev
```
Check the footer across all four pages at desktop and mobile sizes, all service query parameters, email/WhatsApp links and the back-to-top anchor. ZIP checked; actual build not run against your local project.

## Git
```powershell
git check-ignore .env.local
git status
git add src/components/layout/Footer.tsx src/components/layout/FooterMotion.tsx src/components/layout/footer.css src/app/layout.tsx MODULE-09-README.md
git commit -m "Build NUOVO responsive global footer and inquiry navigation"
git push origin main
```
