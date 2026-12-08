import { getSeasonCatalog } from '@tmg/server';
import { EpisodeCard, SectionHeading } from '@tmg/ui';
export const metadata={title:'Season 01 | THE MONEY GAME'};
export default function SeasonPage(){const season=getSeasonCatalog();return <section className="section"><SectionHeading kicker="SEASON 01 / MOZAMBIQUE" title="Nove episódios. Uma jornada." description="Uma experiência de descoberta de possibilidades económicas. A temporada está em produção."/><div className="episodes">{season.episodes.map(e=><EpisodeCard key={e.id} {...e}/>)}</div></section>;}
