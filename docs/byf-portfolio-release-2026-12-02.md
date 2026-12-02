# BYF WIP portfolio addition — 2 December 2026

Live: https://www.ingeniumconsulting.net/results#current-projects and the homepage project rail. BYF Portarlington links to https://byf-portarlington-website.vercel.app/ with the existing WIP badge, including its accessible link label. The actual homepage screenshot is a 1200x833 WebP, 41,484 bytes.

Application commit: 9bd5216928a33546c569262932ddc99bc6224a7b, branch Kyle/add-byf-wip. Deployment: dpl_Hqx9gSUJWk6cf6iCjxxQ7CT2NPdM, https://ingenium-website-3ne5730ku-kyle278s-projects.vercel.app. Promoted to existing production domains. Previous production/rollback: dpl_EJESefii4vykRrTdUcVkPhfqCSTq.

The intervening portfolio update d1c653b was merged before publishing. All twelve existing entries, previews, Farrell's live status and Connie's refreshed screenshot are preserved. Compared with that production source, application changes are one BYF registry entry, one WIP slug and one screenshot. No Portal state, environments or client websites changed.

Verification: focused published-project tests (5) pass; changed-file ESLint passes; Vercel production build and TypeScript pass. Live Our Work at default 1280px and mobile 390px shows the correct WIP label, loaded BYF image, correct destination, new-tab behavior, thirteen entries and no horizontal overflow. Homepage and Our Work HTTP checks cover the BYF label/link and retained entries. No live forms were submitted. Staged deployment authentication was retained; private staging was not treated as anonymous browser proof. Screenshots and machine-readable checks are under the BYF project's ignored qa/ and notes/ folders.
