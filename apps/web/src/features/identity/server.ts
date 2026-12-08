import 'server-only';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {COOKIE_NAME,resolveSession} from '@tmg/server/identity';
export async function requirePlayer(){
 const token=(await cookies()).get(COOKIE_NAME)?.value;
 let principal;try{principal=await resolveSession(token);}catch{redirect('/entrar?estado=indisponivel');}
 if(!principal)redirect('/entrar');
 if(!principal.roles.includes('player'))redirect('/entrar?estado=sem-acesso');
 return principal;
}
