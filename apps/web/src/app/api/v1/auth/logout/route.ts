import {cookies} from 'next/headers';
import {COOKIE_NAME,configuredOrigin,sameOrigin,revokeSession} from '@tmg/server/identity';
import {authRedirect,unavailable,deny,sessionCookie} from '@/features/identity/http';
export const runtime='nodejs';
export async function POST(request:Request){
 try{const origin=configuredOrigin();if(!sameOrigin(request,origin))return deny();
 await revokeSession((await cookies()).get(COOKIE_NAME)?.value);
 const response=authRedirect(origin,'/entrar');sessionCookie(response,origin,'',0);return response;
 }catch{return unavailable();}
}
