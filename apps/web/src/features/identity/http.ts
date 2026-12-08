import 'server-only';
import {NextResponse} from 'next/server';
import {COOKIE_NAME,SESSION_TTL_SECONDS} from '@tmg/server/identity';
export function authRedirect(origin:URL,path:string){const response=NextResponse.redirect(new URL(path,origin),303);response.headers.set('Cache-Control','no-store');return response;}
export function unavailable(){return new Response('Serviço de identidade indisponível.',{status:503,headers:{'Cache-Control':'no-store'}});}
export function deny(){return new Response('Pedido não autorizado.',{status:403,headers:{'Cache-Control':'no-store'}});}
export function sessionCookie(response:NextResponse,origin:URL,token:string,maxAge=SESSION_TTL_SECONDS){response.cookies.set(COOKIE_NAME,token,{httpOnly:true,secure:origin.protocol==='https:',sameSite:'strict',path:'/',maxAge});}
export async function readInvite(request:Request):Promise<string|null>{
 if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/x-www-form-urlencoded'))return null;
 const reader=request.body?.getReader();if(!reader)return null;
 let size=0;const decoder=new TextDecoder();let body='';
 try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>512){await reader.cancel();return null;}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();}finally{reader.releaseLock();}
 const values=new URLSearchParams(body).getAll('convite');return values.length===1?values[0]:null;
}
