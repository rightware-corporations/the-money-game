# TMG engineering handoff — 2026-12-09
Public repository authorized. No real secrets, private documents, unlicensed assets, live sales or production deployment.
## Repository and evidence
- main: af6bd902b3e8720f481731fef179e7c15bd7c890.
- Previous development baseline c27b5a47844a817505b817b4aecb59c37453eecf: GitHub Actions run 48156435504 completed success; domain test job, dependency install, typecheck and Next.js build confirmed. Lockfile was not committed.
- Frontend feat/tmg-frontend-foundation @ 827a8ef7f09f5389905a4c143997fcd56934ffe9: shared public layout, season and episode detail routes, about and campaign preview, 404 and 8 browser cases across desktop/mobile. No approved media, signup, checkout or player yet.
- Backend feat/tmg-backend-foundation @ b28548622fe051433b17b08d25896f982da7ff5e: two SQL migrations, nine draft episodes, constraint checks, published-only catalog view, disposable DB runner. Not yet wired to application.
- Development: CI expanded to retain generated lockfile artifact, conditionally execute browser tests, and run PostgreSQL 16 service validation when runner exists. New jobs pending actual execution.
## Gates
No merges until exact PR HEAD checks are inspected. A skipped SQL/browser step is not a PASS. Lockfile must be committed before reproducible release. No local network/psql available. Do not confuse editorial preview with authorized content access.
## Next
Review PR evidence; resolve failures; obtain and commit lockfile; merge validated changes to development. Then verified identity and protected player portal. Handoff-first/last, no live service without authorization.
