'use client';
import {useCallback,useEffect,useState} from 'react';
import Link from 'next/link';
import {ArrowRight,CheckCircle2,RefreshCcw,ShieldCheck,Server,Settings2} from 'lucide-react';
import {SHAYON_INVITE,inviteTo} from '@/lib/links';

type Guild={id:string;name:string;installed:boolean;owner:boolean};
type Session={authenticated:boolean};
async function json<T>(path:string):Promise<T>{
 const response=await fetch(path,{credentials:'same-origin',cache:'no-store'});
 const result=await response.json().catch(()=>({})) as {error?:string;detail?:string};
 if(!response.ok)throw new Error(result.error||result.detail||'Não foi possível verificar o Discord.');
 return result as T;
}
export function OnboardingWizard(){
 const [step,setStep]=useState(1);
 const [logged,setLogged]=useState<boolean|null>(null);
 const [guilds,setGuilds]=useState<Guild[]>([]);
 const [selected,setSelected]=useState('');
 const [checking,setChecking]=useState(false);
 const [error,setError]=useState('');
 const check=useCallback(async()=>{
  setChecking(true);setError('');
  try{
   const session=await json<Session>('/api/auth/session');
   setLogged(Boolean(session.authenticated));
   if(!session.authenticated){setGuilds([]);return;}
   const summary=await json<{guilds:Guild[]}>('/api/dashboard/summary');
   const found=summary.guilds||[];
   setGuilds(found);
   setSelected(old=>found.some(g=>g.id===old)?old:found.find(g=>g.installed)?.id||found[0]?.id||'');
  }catch(e){setError(e instanceof Error?e.message:'Falha ao verificar a instalação.');}
  finally{setChecking(false);}
 },[]);
 useEffect(()=>{if(step===2)void check();},[step,check]);
 const guild=guilds.find(item=>item.id===selected);
 return <section className="shayon-onboard" aria-label="Assistente de instalação Shayon">
  <div className="eyebrow">ASSISTENTE DE INSTALAÇÃO</div>
  <h2>Três passos para começar.</h2>
  <div className="shayon-onboard-progress" role="list">
   {[['Convidar',1],['Verificar',2],['Configurar',3]].map(([label,n])=><button
    type="button" role="listitem" key={n} disabled={Number(n)>step || Number(n)===3 && !guild?.installed}
    className={'shayon-onboard-step '+(step===n?'is-active':'')+(step>Number(n)?' is-complete':'')}
    onClick={()=>setStep(Number(n))}><span>{step>Number(n)?'✓':n}</span>{label}</button>)}
  </div>
  {step===1&&<div className="shayon-onboard-body">
   <Server size={28}/><h3>1. Convida a Shayon</h3>
   <p>Escolhe um servidor que administras no Discord. Não precisas de conceder a permissão geral <strong>Administrador</strong>.</p>
   <a className="button" href={SHAYON_INVITE} target="_blank" rel="noopener noreferrer">Abrir convite Discord <ArrowRight size={16}/></a>
   <button type="button" className="button button-outline" onClick={()=>setStep(2)}>Já adicionei — verificar instalação</button>
  </div>}
  {step===2&&<div className="shayon-onboard-body">
   <ShieldCheck size={28}/><h3>2. Verifica a instalação</h3>
   <p>A Shayon consulta os servidores que podes administrar e confirma em quais está instalada. Não altera permissões automaticamente.</p>
   {checking?<p>A verificar os teus servidores...</p>:
    logged===false?<div className="shayon-onboard-detail"><p>Para confirmar o servidor, inicia sessão com a tua conta Discord.</p><Link className="button" href="/api/auth/login">Entrar com Discord <ArrowRight size={16}/></Link></div>:
    <div className="shayon-onboard-detail">
     <label htmlFor="shayon-install-guild">Servidor Discord</label>
     <select id="shayon-install-guild" value={selected} onChange={event=>setSelected(event.target.value)}>
      <option value="">Escolher servidor</option>
      {guilds.map(item=><option key={item.id} value={item.id}>{item.name}{item.installed?' · Shayon instalada':''}</option>)}
     </select>
     {guild?.installed?<p className="shayon-onboard-verified"><CheckCircle2 size={16}/> Shayon instalada e servidor administrável.</p>:
      guild?<p>Shayon ainda não detetada neste servidor. Confirma o convite e verifica novamente.</p>:
      <p>Não encontramos servidores administráveis. Confirma a tua conta e a permissão Gerir Servidor.</p>}
     {guild&&!guild.installed&&<a href={inviteTo(guild.id)} className="button button-outline" target="_blank" rel="noopener noreferrer">Adicionar a este servidor</a>}
     <button type="button" className="button button-outline" disabled={checking} onClick={()=>void check()}><RefreshCcw size={15}/> Verificar novamente</button>
     {guild?.installed&&<button type="button" className="button" onClick={()=>setStep(3)}>Continuar para configuração <ArrowRight size={16}/></button>}
    </div>}
   {error&&<p role="alert" className="shayon-onboard-error">{error}</p>}
   <button type="button" className="shayon-onboard-back" onClick={()=>setStep(1)}>← Voltar ao convite</button>
  </div>}
  {step===3&&<div className="shayon-onboard-body">
   <Settings2 size={28}/><h3>3. Configura o teu servidor</h3>
   <p>O bot está instalado no servidor escolhido. Abre o painel para configurar divulgação, catálogo, boas-vindas, tickets e cargos.</p>
   <div className="shayon-onboard-detail">
    <strong>{guild?.name||'Servidor selecionado'}</strong>
    <p>Para abrir o painel dentro do Discord, escreve <code>!shayon</code> num canal de texto.</p>
    <p>Confirma também a hierarquia dos cargos e as permissões nos canais antes de ativares cada módulo. O assistente não substitui esses testes.</p>
    <Link href={'/dashboard?guild='+encodeURIComponent(selected)} className="button">Configurar no painel <ArrowRight size={16}/></Link>
    <Link href={'/parcerias?guild='+encodeURIComponent(selected)} className="button button-outline">Explorar parcerias</Link>
   </div>
   <button type="button" className="shayon-onboard-back" onClick={()=>setStep(2)}>← Voltar à verificação</button>
  </div>}
 </section>;
}
