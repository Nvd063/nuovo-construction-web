# NUOVO Construction Services — Module 05
Artistic homepage content and interactive services showcase.

## Installation
1. Back up or commit your existing project.
2. Extract this ZIP into your existing `nuovo-construction` root and merge directories.
3. Replace only the existing `src/app/page.tsx` when prompted. Module 04's Hero, header, CSS, slideshow and images remain unchanged.
4. The hero's Scroll Down control targets #home-content, which now contains the new content.

No additional dependencies required (Next.js, React, gsap, @gsap/react and lucide-react were installed in previous modules).

## Module content
- Ivory editorial studio introduction (Mubeen Mughal as the sole named owner).
- Eight service descriptions, including Turnkey Solutions, in an interactive accessible accordion.
- On desktop, a paired image changes as the selected service changes. On mobile, the image is displayed inside the expanded service.
- Scrolling entrance motion respecting prefers-reduced-motion.
- Contact inquiry call to action.
- Existing homepage canonical, robots settings and social metadata preserved; WebPage JSON-LD links to the existing organization and website IDs.
- Semantic headings, descriptive image alt text and responsive lazy-loaded Next.js images.

## Generated assets
All visuals are AI-generated design concepts, not actual completed projects or available property listings.
- public/images/home/studio-model.webp
- public/images/home/construction.webp
- public/images/home/renovation-interior.webp
- public/images/home/property-exterior.webp

The About and Contact pages are planned for later modules. Service CTAs pass the selected service in the contact URL; the contact form will handle the parameter when implemented. Service detail URLs have not been created yet.

## Local checks
```powershell
npx tsc --noEmit
npx eslint .
npm run build
npm run dev
```

Check desktop and mobile (320px, 375px, 390px, 768px, 1024px). Verify each service's image, scroll animation, reduced-motion, and layout. The full local Next.js repository is not available here, so this source package has been checked for asset references and archive integrity, but not compiled in your project.

## Git
```powershell
git status
git add .
git commit -m "Build NUOVO editorial homepage and interactive services showcase"
git push origin main
```
