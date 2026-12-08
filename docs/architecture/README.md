# Architecture
One Next.js deployment, four route groups: public, player, admin, partner. Route handlers delegate to server services. Domain policies and contracts are framework-independent. PostgreSQL is planned; no database integration yet. Authorization must be enforced server-side. Do not put provider secrets or private media in public assets.
