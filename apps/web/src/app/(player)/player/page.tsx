import {SectionHeading,Eyebrow} from '@tmg/ui';
import {requirePlayer} from '@/features/identity/server';
import {playerLibrary} from '@tmg/server/identity';
export const metadata={title:'Player Portal | THE MONEY GAME'};
export default async function PlayerPage(){
 const principal=await requirePlayer();const seasons=await playerLibrary(principal);
 return <section className="section"><SectionHeading kicker="PLAYER PORTAL" title="A tua biblioteca." description="Temporadas publicadas associadas aos teus direitos de acesso."/>
 {seasons.length===0?<article><h3>Ainda não tens temporadas disponíveis.</h3><p>Não existem direitos de acesso activos a temporadas publicadas nesta conta.</p></article>:seasons.map(s=><section key={s.id} className="section"><Eyebrow>TEMPORADA</Eyebrow><h2>{s.title}</h2><div className="episodes">{s.episodes.map(e=><article key={e.id}><Eyebrow>EP {String(e.position).padStart(2,'0')}</Eyebrow><h3>{e.title}</h3><p>Progresso registado: {e.positionSeconds} segundos</p><p className="note">Reprodução audiovisual ainda não integrada.</p></article>)}</div></section>)}</section>;
}
