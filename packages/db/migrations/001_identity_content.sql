BEGIN;
CREATE TABLE app_users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 auth_subject text NOT NULL UNIQUE CHECK (length(btrim(auth_subject)) > 0),
 status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','disabled')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE user_roles (
 user_id uuid NOT NULL REFERENCES app_users(id),
 role text NOT NULL CHECK (role IN ('player','partner','content_editor','finance_operator','admin')),
 PRIMARY KEY (user_id,role)
);
CREATE TABLE seasons (
 id text PRIMARY KEY,
 title text NOT NULL CHECK (length(btrim(title)) > 0),
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE episodes (
 id text PRIMARY KEY,
 season_id text NOT NULL REFERENCES seasons(id),
 position integer NOT NULL CHECK (position > 0),
 title text NOT NULL CHECK (length(btrim(title)) > 0),
 description text NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
 UNIQUE (season_id,position),
 UNIQUE (season_id,id)
);
CREATE TABLE entitlements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES app_users(id),
 season_id text NOT NULL REFERENCES seasons(id),
 status text NOT NULL CHECK (status IN ('active','revoked','refunded')),
 starts_at timestamptz NOT NULL,
 expires_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK (expires_at IS NULL OR expires_at > starts_at)
);
CREATE UNIQUE INDEX entitlements_one_active ON entitlements(user_id,season_id) WHERE status='active';
CREATE INDEX episodes_season_status ON episodes(season_id,status,position);
CREATE TABLE episode_progress (
 user_id uuid NOT NULL REFERENCES app_users(id),
 season_id text NOT NULL,
 episode_id text NOT NULL,
 position_seconds integer NOT NULL DEFAULT 0 CHECK (position_seconds >= 0),
 revision bigint NOT NULL DEFAULT 0 CHECK (revision >= 0),
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (user_id,episode_id),
 FOREIGN KEY (season_id,episode_id) REFERENCES episodes(season_id,id)
);
-- No public or end-user DB grants. Service authorization and runtime roles pending.
COMMIT;
