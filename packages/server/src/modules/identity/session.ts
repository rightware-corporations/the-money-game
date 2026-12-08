import {createHash, randomBytes} from 'node:crypto';
import pg from 'pg';
import type {Role, Principal} from '../../../../domain/src/access.ts';
const {Pool}=pg;
export const SESSION_TTL_SECONDS=8*60*60;
export const INVITE_TTL_SECONDS=30*60;
export const COOKIE_NAME='tmg_session';
const TOKEN_PATTERN=/^[A-Za-z0-9_-]{43}$/;
export const newToken=()=>randomBytes(32).toString('base64url');
export const tokenHash=(token:string)=>createHash('sha256').update(token,'utf8').digest('hex');
export const validToken=(token:unknown):token is string=>typeof token==='string'&&TOKEN_PATTERN.test(token);
let pool:pg.Pool|undefined;
function db(){if(!pool){const url=process.env.TMG_DATABASE_URL;if(!url)throw new Error('Database not configured');pool=new Pool({connectionString:url,max:5,connectionTimeoutMillis:5000,statement_timeout:5000});}return pool;}
export async function closeDatabase(){const current=pool;pool=undefined;if(current)await current.end();}
export function configuredOrigin():URL {
 const value=process.env.TMG_ORIGIN;if(!value)throw new Error('Origin not configured');
 const origin=new URL(value);
 if(origin.username||origin.password||origin.pathname!=='/'||origin.search||origin.hash)throw new Error('Invalid configured origin');
 const local=['localhost','127.0.0.1','[::1]'].includes(origin.hostname);
 if(origin.protocol!=='https:'&&!(origin.protocol==='http:'&&local&&process.env.TMG_ALLOW_LOOPBACK_HTTP==='1'))throw new Error('HTTPS required');
 return origin;
}
export function sameOrigin(request:Request,origin:URL){return request.headers.get('origin')===origin.origin;}
export async function redeemInvite(invite:unknown):Promise<string|null>{
 if(!validToken(invite))return null;
 const token=newToken();
 // One SQL statement consumes an invite and creates a session atomically.
 const result=await db().query<{id:string}>(`WITH consumed AS (
 UPDATE login_invites i SET consumed_at=now()
 FROM app_users u WHERE i.user_id=u.id AND u.status='active'
 AND i.token_hash=$1 AND i.consumed_at IS NULL AND i.revoked_at IS NULL AND i.expires_at>now()
 RETURNING i.user_id
 ) INSERT INTO app_sessions(user_id,token_hash,expires_at)
 SELECT user_id,$2,now()+($3::integer*interval '1 second') FROM consumed RETURNING id`,
 [tokenHash(invite),tokenHash(token),SESSION_TTL_SECONDS]);
 return result.rowCount===1?token:null;
}
export async function resolveSession(token:unknown):Promise<Principal|null>{
 if(!validToken(token))return null;
 const result=await db().query<{user_id:string;roles:Role[]}>(`SELECT u.id AS user_id,
 COALESCE(array_agg(r.role) FILTER(WHERE r.role IS NOT NULL),ARRAY[]::text[]) AS roles
 FROM app_sessions s JOIN app_users u ON u.id=s.user_id LEFT JOIN user_roles r ON r.user_id=u.id
 WHERE s.token_hash=$1 AND s.revoked_at IS NULL AND s.expires_at>now() AND u.status='active'
 GROUP BY u.id`,[tokenHash(token)]);
 const row=result.rows[0];return row?{userId:row.user_id,roles:row.roles}:null;
}
export async function revokeSession(token:unknown):Promise<void>{
 if(validToken(token))await db().query('UPDATE app_sessions SET revoked_at=now() WHERE token_hash=$1 AND revoked_at IS NULL',[tokenHash(token)]);
}
export type LibraryEpisode={id:string;title:string;position:number;positionSeconds:number};
export type LibrarySeason={id:string;title:string;episodes:LibraryEpisode[]};
export async function playerLibrary(principal:Principal):Promise<LibrarySeason[]>{
 if(!principal.roles.includes('player'))return [];
 const result=await db().query<{season_id:string;season_title:string;episode_id:string|null;episode_title:string|null;position:number|null;position_seconds:number|null}>(`SELECT s.id AS season_id,s.title AS season_title,e.id AS episode_id,e.title AS episode_title,e.position,p.position_seconds
 FROM app_users u JOIN entitlements a ON a.user_id=u.id JOIN seasons s ON s.id=a.season_id
 LEFT JOIN episodes e ON e.season_id=s.id AND e.status='published'
 LEFT JOIN episode_progress p ON p.user_id=u.id AND p.episode_id=e.id AND p.season_id=s.id
 WHERE u.id=$1 AND u.status='active' AND a.status='active' AND a.starts_at<=now() AND (a.expires_at IS NULL OR a.expires_at>now()) AND s.status='published'
 AND EXISTS(SELECT 1 FROM user_roles r WHERE r.user_id=u.id AND r.role='player')
 ORDER BY s.id,e.position`,[principal.userId]);
 const seasons=new Map<string,LibrarySeason>();
 for(const r of result.rows){let s=seasons.get(r.season_id);if(!s){s={id:r.season_id,title:r.season_title,episodes:[]};seasons.set(r.season_id,s);}if(r.episode_id&&r.episode_title!==null&&r.position!==null)s.episodes.push({id:r.episode_id,title:r.episode_title,position:r.position,positionSeconds:r.position_seconds??0});}
 return [...seasons.values()];
}
// Operator-only provision for an existing active account. No public self-registration.
export async function issueInvite(userId:string):Promise<string|null>{
 const token=newToken();
 const result=await db().query(`INSERT INTO login_invites(user_id,token_hash,expires_at)
 SELECT id,$2,now()+($3::integer*interval '1 second') FROM app_users WHERE id=$1 AND status='active' RETURNING id`,[userId,tokenHash(token),INVITE_TTL_SECONDS]);
 return result.rowCount===1?token:null;
}
