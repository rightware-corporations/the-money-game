BEGIN;
-- Only published seasons and episodes are eligible for public database catalog.
CREATE VIEW published_catalog WITH (security_barrier=true) AS
 SELECT s.id AS season_id,s.title AS season_title,e.id AS episode_id,e.position,e.title,e.description
 FROM seasons s JOIN episodes e ON e.season_id=s.id
 WHERE s.status='published' AND e.status='published';
REVOKE ALL ON published_catalog FROM PUBLIC;
COMMIT;
