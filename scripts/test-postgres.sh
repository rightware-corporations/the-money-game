#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Explicit disposable target only. No arbitrary DATABASE_URL accepted.
[[ "${TMG_DISPOSABLE_DB:-}" == "1" && "${PGDATABASE:-}" == "tmg_ci" && "${PGHOST:-}" == "127.0.0.1" ]] || { echo "Refusing non-disposable database"; exit 1; }
[[ -z "${PGSERVICE:-}" && -z "${PGHOSTADDR:-}" ]] || { echo "Unexpected connection override"; exit 1; }
export PGCONNECT_TIMEOUT=10
PSQL=(psql -X -v ON_ERROR_STOP=1)
[[ "$("${PSQL[@]}" -Atc 'SELECT current_database()')" == tmg_ci ]] || exit 1
[[ "$("${PSQL[@]}" -Atc "SELECT count(*) FROM pg_tables WHERE schemaname='public'")" == 0 ]] || { echo "Database not empty"; exit 1; }
for migration in packages/db/migrations/*.sql; do echo "MIGRATE $migration"; "${PSQL[@]}" -f "$migration"; done
for seed in packages/db/seeds/*.sql; do echo "SEED $seed"; "${PSQL[@]}" -f "$seed"; done
for test in packages/db/tests/*.sql; do echo "TEST $test"; "${PSQL[@]}" -f "$test"; done
echo "PASS: all migration, seed and SQL test files executed"
