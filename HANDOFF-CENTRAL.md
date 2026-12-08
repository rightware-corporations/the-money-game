# TMG engineering handoff — 2026-12-09
Public repository authorized. No real credentials, private proposals, unlicensed media, live sales or production deployment.
## Baseline
main af6bd902b3e8720f481731fef179e7c15bd7c890 unchanged.
development e80b8118abee3fe0d51a34df70bdbc84694d4a03: PR #1 and #2 merged after individual CI success. Frontend run 48186213293 confirmed browser, typecheck and build; backend run 48186219500 confirmed actual SQL validation and build. Combined development CI must be checked separately.
## Current branch
feat/tmg-identity-player: migration 003, alpha one-time invites, hash-only session persistence, role checks and protected Player Portal, PostgreSQL-scoped library, sign-in and logout, integration and browser suites. First implementation commit 134d9ffc9007be97766c3dcbb659e0343d303c6e; subsequent CI commit adds real disposable database for test runs.
Identity design is provisional invitation-only (no public self-registration or password handling); production provider, recovery, abuse protection, runtime privilege separation and audit remain required. No streaming, commerce or payments yet.
## Gates
Inspect exact HEAD CI and do not treat skipped jobs as pass. Lockfile artifact needs retrieval and commit; current installs exploratory. Do not deploy or enable sales. After validated identity, implement resource access and progress updates, content management, then checkout and streaming. Handoff-first/last.
