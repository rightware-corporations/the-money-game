import {configuredOrigin,sameOrigin,redeemInvite} from '@tmg/server/identity';
import {authRedirect,unavailable,deny,sessionCookie,readInvite} from '@/features/identity/http';
export const runtime='nodejs';
export async function POST(request:Request){
 try{
 const origin=configuredOrigin();if(!sameOrigin(request,origin))return deny();
 const invite=await readInvite(request);
 const token=await redeemInvite(invite);
 if(!token)return authRedirect(origin,'/entrar?estado=convite-invalido');
 const response=authRedirect(origin,'/player');sessionCookie(response,origin,token);return response;
 }catch{return unavailable();}
}
