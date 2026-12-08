import Link from 'next/link';
import {BrandMark} from '@tmg/ui';
import {requirePlayer} from '@/features/identity/server';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export default async function PlayerLayout({children}:Readonly<{children:React.ReactNode}>){
 await requirePlayer();
 return <div className="public-shell"><a className="skip-link" href="#player-content">Saltar para conteúdo</a><header><Link href="/" className="brand-link"><BrandMark/></Link><nav aria-label="Player Portal"><Link href="/player">Biblioteca</Link><form method="post" action="/api/v1/auth/logout"><button className="cta cta-secondary" type="submit">Terminar sessão</button></form></nav></header><main id="player-content" className="public-content">{children}</main><footer>THE MONEY GAME · PLAYER PORTAL / ALPHA</footer></div>;
}
