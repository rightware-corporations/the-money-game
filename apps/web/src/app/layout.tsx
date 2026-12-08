import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'THE MONEY GAME | Season 01', description:'Uma experiência digital de descoberta de oportunidades.', robots:{index:false,follow:false}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-MZ"><body>{children}</body></html>;}
