import {test,expect} from '@playwright/test';
import pg from 'pg';
import {randomUUID} from 'node:crypto';
import {issueInvite,closeDatabase} from '../../packages/server/src/modules/identity/session.ts';
test('anonymous portal redirects to sign in',async({page})=>{await page.goto('/player');await expect(page).toHaveURL(/\/entrar$/);await expect(page.getByLabel('Código de convite')).toBeVisible();});
test('real invitation, protected library, logout and replay rejection',async({page})=>{
 const url=process.env.TMG_DATABASE_URL;if(process.env.TMG_DISPOSABLE_DB!=='1'||!url||new URL(url).hostname!=='127.0.0.1'||new URL(url).pathname!=='/tmg_ci')throw new Error('Disposable CI DB required');
 const pool=new pg.Pool({connectionString:url});const id=randomUUID();
 try{await pool.query("INSERT INTO app_users(id,auth_subject) VALUES($1,$2)",[id,'e2e-'+id]);await pool.query("INSERT INTO user_roles VALUES($1,'player')",[id]);const invite=await issueInvite(id);if(!invite)throw new Error('Fixture invite not issued');
 await page.goto('/entrar');await page.getByLabel('Código de convite').fill(invite);await page.getByRole('button',{name:'Entrar no Player Portal'}).click();await expect(page).toHaveURL(/\/player$/);await expect(page.getByRole('heading',{name:'A tua biblioteca.'})).toBeVisible();await expect(page.getByText('Ainda não tens temporadas disponíveis.')).toBeVisible();const cookie=(await page.context().cookies()).find(c=>c.name==='tmg_session');expect(cookie?.httpOnly).toBe(true);expect(cookie?.sameSite).toBe('Strict');await page.getByRole('button',{name:'Terminar sessão'}).click();await expect(page).toHaveURL(/\/entrar$/);await page.goto('/player');await expect(page).toHaveURL(/\/entrar$/);await page.getByLabel('Código de convite').fill(invite);await page.getByRole('button',{name:'Entrar no Player Portal'}).click();await expect(page.getByRole('alert')).toContainText('Convite inválido');}finally{await pool.end();await closeDatabase();}
});

test('cross-origin authentication mutation rejected',async({request})=>{for(const path of ['/api/v1/auth/invite','/api/v1/auth/logout']){const res=await request.post(path,{headers:{origin:'https://invalid.example'},form:{convite:'invalid'},maxRedirects:0});expect(res.status()).toBe(403);}});
