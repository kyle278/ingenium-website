# Public email preferences release — 7 December 2026

Production pages:
- https://www.ingeniumconsulting.net/unsubscribe
- https://www.ingeniumconsulting.net/email-preferences

Deployment: `dpl_GEtDb3dkpgQdJysaSQRntFDP1XWp`,
https://ingenium-website-c22m9ifbn-kyle278s-projects.vercel.app.
Application commit: `9f570a9`, branch `Kyle/email-preferences-20261207`, pushed to
GitHub. Release source:
`C:/Users/kyler/.codex/worktrees/ingenium-crm-preview-build/ingenium-website`.
Only seven scoped files were applied on top of the exact preceding production
commit `6894bc5`; unrelated changes in the original checkout were not deployed.

Rollback: `vercel promote https://ingenium-website-obbazft8l-kyle278s-projects.vercel.app --yes`
(previous production `dpl_DvhvqXob8nnm9tz2Agv5FbENQ5N8`).

108 tests, scoped ESLint, Vercel compilation and TypeScript passed. Existing
optional Portal project-feed 404 warnings remain independent of this release.
The published pages return 200, display their branded personalised-link recovery
state, load their logo/styles and contain no scripts. Live signed-out browser
checks with JavaScript disabled passed at 1440px/390px with no overflow or page
errors; private cache and no-referrer headers were confirmed. Homepage, Results
and About still return 200. Local evidence:
`.codex-preview/preferences/live-verification.json` and `live-*.png` in the
original workspace; production-checkout tests: `.vercel/preferences-tests.txt`.

The issued preference centre UUID, website server key and verification challenge
are absent from the Vercel production environment. Both health URLs return 503,
plain text `Verification is not configured`. Public DNS previously returned
ENOTFOUND for `_ingenium-preferences.www.ingeniumconsulting.net`. No dummy
credentials or invented challenges were added. Complete the Portal/DNS steps in
`EMAIL-PREFERENCES-SETUP.md`, then activate and test only with a designated,
authorised recipient. No real recipient consent was changed or tested.
