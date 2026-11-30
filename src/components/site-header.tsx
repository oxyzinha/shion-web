'use client';
import Link from 'next/link';
import {Menu,X} from 'lucide-react';
import {useState} from 'react';
import {SHAYON_DISCORD_SERVER_URL} from '@/lib/links';
const links=[
 ['Início','/'],
 ['Descobrir','/descobrir'],
 ['Parcerias','/parcerias'],
 ['Adicionar','/adicionar'],
];
export function Header(){
 const [open,setOpen]=useState(false);
 return <header className="header"><div className="wrap head-inner">
  <Link href="/" className="brand" onClick={()=>setOpen(false)}>
   <img src="/shion-icon.png" alt="" className="brand-avatar"/> SHAYON <span className="brand-heart">♡</span>
  </Link>
  <nav aria-label="Navegação principal" className={'nav '+(open?'nav-open':'')}>
   {links.map(([title,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{title}</Link>)}
   {SHAYON_DISCORD_SERVER_URL&&<a href={SHAYON_DISCORD_SERVER_URL} target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)}>Discord oficial</a>}
  </nav>
  <Link className="button button-small header-cta" href="/dashboard">Entrar no painel</Link>
  <button className="menu-btn" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
 </div></header>;
}
export function Footer(){
 return <footer className="footer"><div className="wrap footer-inner">
  <div><div className="brand"><img src="/shion-icon.png" alt="" className="brand-avatar"/> SHAYON ♡</div><p>Descobre o teu universo. Cresce ao teu ritmo.</p></div>
  <div className="footer-links"><Link href="/descobrir">Descobrir</Link><Link href="/parcerias">Parcerias</Link><Link href="/documentacao">Ajuda</Link><Link href="/estado">Estado</Link><Link href="/privacidade">Privacidade</Link>{SHAYON_DISCORD_SERVER_URL&&<a href={SHAYON_DISCORD_SERVER_URL} target="_blank" rel="noopener noreferrer">Discord oficial</a>}</div>
  <small>© {new Date().getFullYear()} Shayon.</small>
 </div></footer>;
}