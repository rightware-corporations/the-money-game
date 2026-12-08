import {Eyebrow} from '@tmg/ui';
export const metadata={title:'Entrar | THE MONEY GAME'};
const messages:Record<string,string>={'convite-invalido':'Convite inválido, expirado ou já utilizado.','indisponivel':'Serviço temporariamente indisponível.','sem-acesso':'Esta conta não possui acesso ao Player Portal.'};
export default async function SignIn({searchParams}:{searchParams:Promise<{estado?:string|string[]}>}){
 const {estado}=await searchParams;const message=typeof estado==='string'&&Object.hasOwn(messages,estado)?messages[estado]:null;
 return <section className="section auth-panel"><Eyebrow>PLAYER ACCESS / ALPHA</Eyebrow><h1>O teu próximo movimento.</h1><p>Acesso de laboratório por convite individual. O registo público ainda não está disponível.</p>{message&&<p role="alert" className="auth-alert">{message}</p>}<form action="/api/v1/auth/invite" method="post" className="auth-form"><label htmlFor="convite">Código de convite</label><input id="convite" name="convite" type="password" required minLength={43} maxLength={43} autoComplete="off" spellCheck={false}/><button className="cta" type="submit">Entrar no Player Portal</button></form></section>;
}
