BEGIN;
CREATE TABLE login_invites (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES app_users(id),
 token_hash text NOT NULL UNIQUE CHECK (token_hash ~ '^[0-9a-f]{64}$'),
 created_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL,
 consumed_at timestamptz,
 revoked_at timestamptz,
 CHECK (expires_at > created_at),
 CHECK (consumed_at IS NULL OR consumed_at >= created_at)
);
CREATE TABLE app_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES app_users(id),
 token_hash text NOT NULL UNIQUE CHECK (token_hash ~ '^[0-9a-f]{64}$'),
 created_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL,
 revoked_at timestamptz,
 CHECK (expires_at > created_at)
);
CREATE INDEX app_sessions_user_active ON app_sessions(user_id) WHERE revoked_at IS NULL;
CREATE INDEX login_invites_user ON login_invites(user_id);
REVOKE ALL ON login_invites, app_sessions FROM PUBLIC;
COMMIT;
