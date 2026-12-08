# Database foundation
001 creates identity, roles, seasons, episodes, entitlements and progress.
Apply once to an empty disposable PostgreSQL database (13+):
```sh
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f packages/db/migrations/001_identity_content.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f packages/db/seeds/001_season_preview.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f packages/db/tests/001_constraints.sql
```
No migration runner, runtime database role, authentication adapter, or live connection yet. Do not run on production. Active grants may need expiry reconciliation before new grants are issued; commerce source and payment audit tables are future migrations. SQL not executed in the authoring environment.
