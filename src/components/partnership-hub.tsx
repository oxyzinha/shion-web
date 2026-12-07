'use client';
import {useCallback,useEffect,useState} from 'react';
import Link from 'next/link';
import {ArrowRight,CheckCircle2,Clock3,Handshake,RefreshCcw,ShieldCheck,XCircle} from 'lucide-react';

type Guild={id:string;name:string;installed:boolean};
type Candidate={id:string;name:string;category:string;language:string};
type Partnership={
 id:number;source_id:string;target_id:string;source_name:string;target_name:string;
 status:'pending'|'accepted'|'declined'|'cancelled';note:string;
 frequency_hours:number;channel_id:string;created_at:number;updated_at:number;
 last_sent_at:number|null;publications:number;
};
type Hub={requests:Partnership[];candidates:Candidate[];frequency_options:number[];note:string};
type Channel={id:string;name:string;type:number};
type Session={authenticated:boolean};
const STATUS:Record<string,string>={pending:'Pendente',accepted:'Ativa',declined:'Recusada',cancelled:'Cancelada'};
const fmt=(stamp:number|null)=>stamp?new Date(stamp*1000).toLocaleDateString('pt-PT',{day:'2-digit',month:'short',year:'numeric'}):'Ainda sem publicações';
async function api<T>(url:string,options?:RequestInit):Promise<T>{
 const response=await fetch(url,{cache:'no-store',credentials:'same-origin',...options});
 const body=await response.json().catch(()=>({})) as {detail?:string;error?:string};
 if(!response.ok)throw new Error(body.detail||body.error||'Não foi possível contactar a Shayon.');
 return body as T;
}
export function PartnershipHub(){
 const [logged,setLogged]=useState<boolean|null>(null);
 const [guilds,setGuilds]=useState<Guild[]>([]);
 const [guildId,setGuildId]=useState('');
 const [hub,setHub]=useState<Hub|null>(null);
 const [channels,setChannels]=useState<Channel[]>([]);
 const [target,setTarget]=useState('');
 const [note,setNote]=useState('');
 const [selectedChannels,setSelectedChannels]=useState<Record<number,string>>({});
 const [frequency,setFrequency]=useState<Record<number,number>>({});
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [feedback,setFeedback]=useState('');
 const [loading,setLoading]=useState(true);
 const load=useCallback(async(id:string)=>{
  setLoading(true);setError('');setHub(null);setTarget('');
  try{
   const [requests,editor]=await Promise.all([
    api<Hub>('/api/dashboard/'+id+'/partnerships'),
    api<{options?:{channels?:Channel[]}}>('/api/dashboard/'+id+'/editor'),
   ]);
   setHub(requests);
   setChannels((editor.options?.channels||[]).filter(ch=>ch.type===0));
  }catch(e){setError(e instanceof Error?e.message:'Não foi possível carregar as parcerias.');setChannels([]);}
  finally{setLoading(false);}
 },[]);
 useEffect(()=>{
  let active=true;
  void (async()=>{
   try{
    const session=await api<Session>('/api/auth/session');
    if(!active)return;
    setLogged(Boolean(session.authenticated));
    if(!session.authenticated){setLoading(false);return;}
    const summary=await api<{guilds:Guild[]}>('/api/dashboard/summary');
    if(!active)return;
    const available=(summary.guilds||[]).filter(item=>item.installed);
    setGuilds(available);
    const requested=new URLSearchParams(window.location.search).get('guild');
    const chosen=available.find(g=>g.id===requested)?.id||available[0]?.id||'';
    setGuildId(chosen);
    if(chosen)await load(chosen);
    else setLoading(false);
   }catch(e){if(active){setError(e instanceof Error?e.message:'Não foi possível carregar a conta.');setLoading(false);}}
  })();
  return()=>{active=false;};
 },[load]);
 const refresh=async()=>{if(guildId)await load(guildId);};
 const act=async(path:string,payload:object,success:string)=>{
  setBusy(true);setError('');setFeedback('');
  try{
   await api(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   setFeedback(success);
   if(guildId){
    const data=await api<Hub>('/api/dashboard/'+guildId+'/partnerships');
    setHub(data);setTarget('');setNote('');
   }
  }catch(e){setError(e instanceof Error?e.message:'Não foi possível concluir o pedido.');}
  finally{setBusy(false);}
 };
 const send=()=>{if(!guildId||!target)return;void act('/api/dashboard/'+guildId+'/partnerships/request',{target_id:target,note},'Pedido enviado. O outro administrador terá de aprovar.');};
 const decision=(item:Partnership,action:'accept'|'decline'|'cancel')=>{
  const channel=selectedChannels[item.id]||channels[0]?.id||'';
  if(action==='accept'&&!channel){setError('Escolhe primeiro um canal onde a Shayon possa anunciar.');return;}
  void act('/api/dashboard/'+guildId+'/partnerships/'+item.id+'/decision',{
   action,channel_id:action==='accept'?channel:'',frequency_hours:frequency[item.id]||24,
  },action==='accept'?'Parceria aprovada. Os anúncios passam a respeitar a frequência escolhida.':action==='decline'?'Pedido recusado.':'Parceria cancelada.');
 };
 const incoming=hub?.requests.filter(p=>p.target_id===guildId && p.status==='pending')||[];
 const active=hub?.requests.filter(p=>p.status==='accepted')||[];
 const other=hub?.requests.filter(p=>p.status!=='accepted' && !(p.status==='pending'&&p.target_id===guildId))||[];
 return <section className="partner-hub" aria-label="Central de Parcerias da Shayon">
  <div className="partner-hub-head"><div className="eyebrow">SHAYON · CENTRAL DE PARCERIAS</div>
   <h2>Parcerias sob o teu <em>controlo.</em></h2>
   <p>Envia pedidos a comunidades inscritas, aprova os que recebes e acompanha as publicações. Nada é enviado sem autorização.</p>
  </div>
  {logged===false?<div className="partner-hub-empty">
   <ShieldCheck size={24}/><h3>Entra com Discord para gerir parcerias</h3>
   <p>Só os administradores dos servidores podem criar e aprovar pedidos.</p>
   <Link href="/api/auth/login" className="button">Entrar com Discord <ArrowRight size={16}/></Link>
  </div>:<>
   {guilds.length>0&&<div className="partner-hub-toolbar">
    <label htmlFor="partnership-guild">Gerir servidor</label>
    <select id="partnership-guild" value={guildId} onChange={event=>{setGuildId(event.target.value);void load(event.target.value);}}>
     {guilds.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
    </select>
    <button type="button" className="button button-outline button-small" disabled={busy||loading} onClick={()=>void refresh()}><RefreshCcw size={15}/> Atualizar</button>
   </div>}
   {error&&<p className="partner-hub-error" role="alert">{error}</p>}
   {feedback&&<p className="partner-hub-success" role="status"><CheckCircle2 size={16}/>{feedback}</p>}
   {loading?<p className="partner-hub-note">A carregar as parcerias...</p>:
    guilds.length===0?<div className="partner-hub-empty"><Handshake size={26}/><h3>Adiciona a Shayon a um servidor</h3><p>Precisas de administrar um servidor onde a Shayon já está instalada.</p><Link className="button" href="/adicionar">Adicionar Shayon</Link></div>:
    hub&&<div className="partner-hub-sections">
     <section className="partner-hub-panel">
      <div className="partner-hub-panel-heading"><h3>Enviar um pedido</h3><span><Handshake size={16}/> Parcerias voluntárias</span></div>
      <p>As duas comunidades precisam de ter a divulgação e a listagem pública ativas.</p>
      <div className="partner-hub-form">
       <label htmlFor="partner-target">Comunidade destinatária</label>
       <select id="partner-target" value={target} onChange={e=>setTarget(e.target.value)}>
        <option value="">Escolher comunidade...</option>
        {hub.candidates.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}
       </select>
       <label htmlFor="partner-note">Mensagem ao administrador (opcional)</label>
       <textarea id="partner-note" value={note} maxLength={300} rows={3} onChange={e=>setNote(e.target.value)} placeholder="Olá! Gostávamos de colaborar com a vossa comunidade."/>
       <button type="button" className="button" disabled={busy||!target} onClick={send}>Enviar pedido <ArrowRight size={16}/></button>
       {hub.candidates.length===0&&<small>Não há outras comunidades públicas disponíveis para pedidos. Ativa a tua comunidade no painel e partilha o catálogo.</small>}
      </div>
     </section>
     <section className="partner-hub-panel"><h3>Pedidos recebidos <span className="partner-hub-count">{incoming.length}</span></h3>
      {incoming.length===0?<p>Não há pedidos pendentes neste servidor.</p>:incoming.map(item=><article className="partner-hub-request" key={item.id}>
       <strong>{item.source_name}</strong><small>Recebido a {fmt(item.created_at)}</small>
       {item.note&&<p className="partner-hub-message">{item.note}</p>}
       <label htmlFor={'channel-'+item.id}>Canal autorizado a receber os anúncios</label>
       <select id={'channel-'+item.id} value={selectedChannels[item.id]||channels[0]?.id||''} onChange={e=>setSelectedChannels(v=>({...v,[item.id]:e.target.value}))}>
        {channels.length===0&&<option value="">Sem canais disponíveis</option>}
        {channels.map(ch=><option key={ch.id} value={ch.id}>#{ch.name}</option>)}
       </select>
       <label htmlFor={'frequency-'+item.id}>Frequência máxima por parceria</label>
       <select id={'frequency-'+item.id} value={frequency[item.id]||24} onChange={e=>setFrequency(v=>({...v,[item.id]:Number(e.target.value)}))}>
        {hub.frequency_options.map(n=><option key={n} value={n}>{n<24?'A cada '+n+' horas':n===24?'Uma vez por dia':n===168?'Uma vez por semana':'A cada '+n/24+' dias'}</option>)}
       </select>
       <div className="partner-hub-actions">
        <button type="button" className="button button-small" disabled={busy||channels.length===0} onClick={()=>decision(item,'accept')}><CheckCircle2 size={16}/> Aprovar</button>
        <button type="button" className="button button-outline button-small" disabled={busy} onClick={()=>decision(item,'decline')}><XCircle size={16}/> Recusar</button>
       </div>
      </article>)}
     </section>
     <section className="partner-hub-panel"><h3>Parcerias ativas <span className="partner-hub-count">{active.length}</span></h3>
      {active.length===0?<p>Quando um pedido for aprovado, aparece aqui com o histórico real de publicações.</p>:active.map(item=><article className="partner-hub-request" key={item.id}>
       <strong>{item.source_name} → {item.target_name}</strong>
       <div className="partner-hub-meta"><span><Clock3 size={14}/> A cada {item.frequency_hours} h</span><span>{item.publications} publicações</span><span>Última: {fmt(item.last_sent_at)}</span></div>
       <button className="button button-outline button-small" type="button" disabled={busy} onClick={()=>decision(item,'cancel')}>Cancelar parceria</button>
      </article>)}
     </section>
     <section className="partner-hub-panel"><h3>Histórico de pedidos</h3>
      {other.length===0?<p>Ainda não existem outros pedidos.</p>:other.map(item=><div className="partner-hub-history" key={item.id}>
       <div><strong>{item.source_name} → {item.target_name}</strong><small>{fmt(item.updated_at)}</small></div>
       <span>{STATUS[item.status]||item.status}</span>
       {item.status==='pending'&&item.source_id===guildId&&<button type="button" disabled={busy} onClick={()=>decision(item,'cancel')}>Cancelar</button>}
      </div>)}
     </section>
    </div>}
  </>}
  <p className="partner-hub-note"><ShieldCheck size={15}/> A Shayon só publica em canais expressamente aprovados. As contagens são publicações efetuadas, não novos membros.</p>
 </section>;
}
