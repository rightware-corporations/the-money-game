-- Run only in a disposable database after migration and seed.
BEGIN;
DO $$
DECLARE u uuid; other_season text := 'test-other';
BEGIN
 IF (SELECT count(*) FROM episodes WHERE season_id='season-01') <> 9 THEN RAISE EXCEPTION 'expected 9 episodes'; END IF;
 INSERT INTO app_users(auth_subject) VALUES ('test-subject') RETURNING id INTO u;
 INSERT INTO user_roles VALUES(u,'player');
 BEGIN
  INSERT INTO user_roles VALUES(u,'unknown');
  RAISE EXCEPTION 'invalid role accepted';
 EXCEPTION WHEN check_violation THEN NULL; END;
 BEGIN
  INSERT INTO episodes(id,season_id,position,title) VALUES('test-duplicate','season-01',1,'Duplicate');
  RAISE EXCEPTION 'duplicate position accepted';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN
  INSERT INTO entitlements(user_id,season_id,status,starts_at,expires_at) VALUES(u,'season-01','active',now(),now()-interval '1 hour');
  RAISE EXCEPTION 'invalid expiry accepted';
 EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO entitlements(user_id,season_id,status,starts_at) VALUES(u,'season-01','active',now());
 BEGIN
  INSERT INTO entitlements(user_id,season_id,status,starts_at) VALUES(u,'season-01','active',now());
  RAISE EXCEPTION 'duplicate active grant accepted';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 INSERT INTO seasons(id,title) VALUES(other_season,'Test');
 BEGIN
  INSERT INTO episode_progress(user_id,season_id,episode_id) VALUES(u,other_season,'ep01');
  RAISE EXCEPTION 'cross-season progress accepted';
 EXCEPTION WHEN foreign_key_violation THEN NULL; END;
 BEGIN
  INSERT INTO episode_progress(user_id,season_id,episode_id,position_seconds) VALUES(u,'season-01','ep01',-1);
  RAISE EXCEPTION 'negative progress accepted';
 EXCEPTION WHEN check_violation THEN NULL; END;
END $$;
ROLLBACK;
