# Filtered responsive project showcase - 3 December 2026

Production: https://www.ingeniumconsulting.net/results#current-projects
Deployment: dpl_DvhvqXob8nnm9tz2Agv5FbENQ5N8, https://ingenium-website-obbazft8l-kyle278s-projects.vercel.app
Source: C:/Users/kyler/.codex/worktrees/ingenium-crm-preview-build/ingenium-website, Kyle/filtered-project-showcase-20261203, based on 31c05cc. Preserves latest leadership title and BYF/portfolio additions.
Rollback: vercel promote https://ingenium-website-d2q8tqaci-kyle278s-projects.vercel.app --yes (previous production dpl_4E6dFbxPQQceGFHoCy99hR3csS4F).

Approved hybrid concept 4 is implemented: sticky filter/index sidebar and asymmetric editorial project grid, real desktop/mobile preview compositions, faint per-site accent backgrounds. The website gallery now leads Our Work; all existing CRM proof, enquiry example, template gallery and callback links remain below. Homepage rail uses the same responsive compositions and retains WIP badges. All thirteen current projects and URLs are preserved; Farrell remains live.

## Classification and interaction
lib/current-projects.ts owns the typed registry and filter logic. Each project can have arbitrary combinations of industry and website-type tags; taxonomy options are centralized. OR within each group, AND between industry/type groups, combined with case-insensitive name/description/tag-label search. Selected tags can be removed individually or reset together. Native checkboxes, result announcement, empty state, keyboard focus, mobile filter disclosure and return-to-results focus are supported. Catalogue is distinct from ecommerce; classification follows actual captured website features. The two yoga sites also belong to Health & fitness, and jiu jitsu projects belong to both specific and broader sport/fitness categories.

## Assets and validation
26 actual homepage captures: desktop 1440x1000 rendered to 1200x833 WebP, mobile 390x844 with real mobile context. Optional consent declined, visible images/font/navbar readiness checked. Connie Wix mobile requires mobile UA/touch settings. Combined asset size ~1.37MiB. No AI-generated images are shipped. Dated captures are public/project-previews/*-20261203-{desktop,mobile}.webp.

All 94 tests pass, touched-file ESLint and TypeScript pass, Vercel production build passes. Local first round and live confirming round at 1440/390 verify all 13 projects/26 images, no page errors or horizontal overflow, phone previews contained in canvases, keyboard checkbox toggling, multi-tag selection, cross-group intersection, empty/reset, ecommerce selection, search/removal, mobile return-to-results focus, jump navigation and homepage rail. Visual desktop/mobile inspection passed. Evidence/scripts/manifests/contact sheet: .vercel/showcase-20261203/.

The existing optional Portal projects API continues to return 404 independently of this direct registry gallery. No Portal records, CMS generation, integration secrets, client sites or real submissions were changed. This release does not claim a new end-to-end Portal verification.
