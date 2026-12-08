import Link from 'next/link';
import { BrandMark } from '@tmg/ui';
export default function PublicLayout({children}:Readonly<{children:React.ReactNode}>){
 return <div className="public-shell"><a className="skip-link" href="#conteudo">Saltar para conteúdo</a><header><Link href="/" className="brand-link"><BrandMark/></Link><nav aria-label="Navegação principal"><Link href="/temporada">Temporada</Link><Link href="/#universos">Universos</Link><Link href="/sobre">Sobre</Link><Link href="/entrar">Entrar</Link></nav></header><main id="conteudo" className="public-content">{children}</main><footer><span>THE MONEY GAME · Season 01 · Pré-visualização</span><Link href="/sobre">Sobre o projecto</Link></footer></div>;
}
