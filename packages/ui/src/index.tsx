import type { ReactNode } from 'react';
export function BrandMark(){return <span className="brand" aria-label="THE MONEY GAME">THE<br/>MONEY<br/><em>GAME. ↗</em></span>;}
export function Eyebrow({children}:{children:ReactNode}){return <p className="eyebrow">{children}</p>;}
export function ActionLink({href,children,secondary=false}:{href:string;children:ReactNode;secondary?:boolean}){return <a className={secondary?'cta cta-secondary':'cta'} href={href}>{children}</a>;}
export function SectionHeading({kicker,title,description}:{kicker:string;title:string;description?:string}){return <div className="section-heading"><Eyebrow>{kicker}</Eyebrow><h2>{title}</h2>{description&&<p>{description}</p>}</div>;}
export function EpisodeCard({position,title,description}:{position:number;title:string;description:string}){return <article className="episode-card"><span className="episode-number" aria-hidden="true">{String(position).padStart(2,'0')}</span><Eyebrow>EPISÓDIO {String(position).padStart(2,'0')}</Eyebrow><h3>{title}</h3><p>{description}</p><span className="episode-state">Em produção</span></article>;}
