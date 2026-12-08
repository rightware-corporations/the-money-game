BEGIN;
DO $$
DECLARE u uuid; actual integer;
BEGIN
 SELECT count(*) INTO actual FROM published_catalog;
 IF actual <> 0 THEN RAISE EXCEPTION 'draft catalog leaked'; END IF;
 UPDATE episodes SET status='published' WHERE id='ep01';
 IF EXISTS(SELECT 1 FROM published_catalog) THEN RAISE EXCEPTION 'draft season leaked'; END IF;
 UPDATE seasons SET status='published' WHERE id='season-01';
 SELECT count(*) INTO actual FROM published_catalog;
 IF actual <> 1 OR NOT EXISTS(SELECT 1 FROM published_catalog WHERE episode_id='ep01') THEN RAISE EXCEPTION 'catalog projection mismatch'; END IF;
 UPDATE seasons SET status='archived' WHERE id='season-01';
 IF EXISTS(SELECT 1 FROM published_catalog) THEN RAISE EXCEPTION 'archived season leaked'; END IF;
 INSERT INTO app_users(auth_subject) VALUES('tmg-ci-user-002') RETURNING id INTO u;
 BEGIN
   INSERT INTO app_users(auth_subject) VALUES('tmg-ci-user-002');
   RAISE EXCEPTION 'duplicate identity accepted';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN
   INSERT INTO user_roles(user_id,role) VALUES(gen_random_uuid(),'player');
   RAISE EXCEPTION 'orphan role accepted';
 EXCEPTION WHEN foreign_key_violation THEN NULL; END;
 BEGIN
   INSERT INTO app_users(auth_subject,status) VALUES('bad-status','unknown');
   RAISE EXCEPTION 'invalid user status accepted';
 EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO entitlements(user_id,season_id,status,starts_at) VALUES(u,'season-01','active',now());
 UPDATE entitlements SET status='revoked' WHERE user_id=u;
 INSERT INTO entitlements(user_id,season_id,status,starts_at) VALUES(u,'season-01','active',now());
 IF (SELECT count(*) FROM entitlements WHERE user_id=u AND status='active') <> 1 THEN RAISE EXCEPTION 'grant replacement invalid'; END IF;
END $$;
ROLLBACK;
