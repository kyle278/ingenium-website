# Portfolio release - 2 December 2026
Production: https://www.ingeniumconsulting.net/results#current-projects
Deployment: dpl_EJESefii4vykRrTdUcVkPhfqCSTq, https://ingenium-website-8el7apj0c-kyle278s-projects.vercel.app
Previous production: dpl_HGu3BpKyQQHxqKxiFREn1XcKbEdf, https://ingenium-website-exemqbwt9-kyle278s-projects.vercel.app (rollback with vercel promote).
Source: C:/Users/kyler/.codex/worktrees/ingenium-crm-preview-build/ingenium-website, based on the exact latest production source b653b7b. Original dirty workspace received only the matching portfolio data/images and corrected legacy Farrell status.
Added EPX Interiors (https://epxinteriors.ie/), Taking Care of Beauty (https://taking-care-of-beauty.vercel.app/), and Earth & Aura (https://earthandaura.ie/), shown first in the existing homepage rail and Results gallery. Twelve total projects. Existing WIP assignments retained; Taking Care of Beauty retains the existing preview-host Sample rule. Farrell uses https://www.farrellcleaning.ie/ and an explicit live exception. Connie's dated screenshot shows Classes, About, Testimonials and Book a Class. All four fresh compressed WebP assets visually inspected; optional EPX analytics rejected before capture.
Validation: all 91 tests passed, changed-file ESLint passed, Vercel production build/TypeScript passed. Existing optional Portal projects API 404 persists independently of the direct gallery. Live desktop/mobile verification evidence is stored in .vercel/portfolio-20261202/. No Portal configuration, records or external client websites changed.

Final live checks passed at 1440px and 390px on homepage and Results: 12 project links, all previews loaded, new names present, Farrell canonical URL and no Sample label, no overflow or page errors.
