# Database foundation
001: identity, roles, seasons, episodes, entitlements and progress.
002: published-only catalog projection (draft content remains private).
Use unique episode identifiers across future seasons, e.g. s02-ep01.
Run scripts/test-postgres.sh ONLY against an empty disposable database named tmg_ci at 127.0.0.1 with TMG_DISPOSABLE_DB=1. Configure PGUSER, PGPASSWORD, PGPORT as appropriate; do not commit credentials. GitHub Actions will provision the disposable database on PR validation.
No migration ledger or production runtime credentials yet. The current API is still an in-memory editorial preview, not a consumer of the view. Runtime grants and verified identity adapter remain pending.
