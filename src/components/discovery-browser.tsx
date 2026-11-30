'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {Search,SlidersHorizontal,UsersRound} from 'lucide-react';
import {CommunityCard} from '@/components/community-card';

export type Community={
 id:string;name:string;description:string;category:string;category_label:string;
 language:string;language_label:string;tags:string[];partner:boolean;match_reason?:string;
 icon_url?:string|null;banner_url?:string|null;created_at?:string|null;member_count?:number|null;
};
export const CATEGORY_LABELS:Record<string,string>={
 jogos:'Jogos',tecnologia:'Tecnologia',roleplay:'Roleplay',
 anime:'Anime',conversa:'Conversa e amizades',arte:'Arte e criatividade',
 musica:'Música',outros:'Outros',
};
export const LANGUAGE_LABELS:Record<string,string>={
 'pt-PT':'Português (Portugal)','pt-BR':'Português (Brasil)',
 en:'English',es:'Español',outro:'Outro',
};
export function DiscoveryBrowser({communities,featured=[]}:{communities:Community[];featured?:string[]}){
 const [search,setSearch]=useState('');
 const [category,setCategory]=useState('');
 const [language,setLanguage]=useState('');
 const [partner,setPartner]=useState(false);
 const [interests,setInterests]=useState<string[]>([]);
 const [ranked,setRanked]=useState(communities);
 const [recommending,setRecommending]=useState(false);
 const [recommendationError,setRecommendationError]=useState('');
 useEffect(()=>{
  if(interests.length===0){setRanked(communities);setRecommending(false);setRecommendationError('');return;}
  const controller=new AbortController();
  setRecommending(true);
  setRecommendationError('');
  const timer=window.setTimeout(()=>{
   const query=new URLSearchParams({interests:interests.join(',')});
   void fetch('/api/descobrir/recomendar?'+query,{cache:'no-store',signal:controller.signal})
    .then(async reply=>{
     if(!reply.ok)throw new Error('Não foi possível atualizar as sugestões.');
     const result=await reply.json() as {servers?:Community[]};
     if(!controller.signal.aborted)setRanked(Array.isArray(result.servers)?result.servers:[]);
    })
    .catch(()=>{if(!controller.signal.aborted){setRanked(communities);setRecommendationError('Não foi possível personalizar agora. Estás a ver o catálogo completo.');}})
    .finally(()=>{if(!controller.signal.aborted)setRecommending(false);});
  },180);
  return ()=>{window.clearTimeout(timer);controller.abort();};
 },[communities,interests]);
 const toggleInterest=(value:string)=>{
  setInterests(previous=>previous.includes(value)
   ?previous.filter(item=>item!==value)
   :previous.length<3?[...previous,value]:previous);
 };
 const visible=useMemo(()=>{
  const q=search.trim().toLocaleLowerCase('pt-PT');
  return ranked.filter(item=>
   (!category||item.category===category)
   &&(!language||item.language===language)
   &&(!partner||item.partner)
   &&(!q||[item.name,item.description,...item.tags].join(' ').toLocaleLowerCase('pt-PT').includes(q))
  );
 },[ranked,search,category,language,partner]);
 const dated=visible.filter(item=>item.created_at && !Number.isNaN(Date.parse(item.created_at))).sort(
  (a,b)=>Date.parse(b.created_at||'')-Date.parse(a.created_at||'')
 );
 const small=visible.filter(item=>typeof item.member_count==='number' && item.member_count>=0 && item.member_count<100);
 const weekly=featured.map(id=>visible.find(item=>item.id===id)).filter((item):item is Community=>Boolean(item));
 const renderSection=(heading:string,detail:string,items:Community[])=>items.length>0&&<section className="discovery-featured" aria-label={heading}>
  <div className="discovery-featured-head"><div><h2>{heading}</h2><p>{detail}</p></div></div>
  <div className="discovery-grid">{items.slice(0,3).map(item=><CommunityCard key={item.id} item={item} personalized={interests.length>0}/>)}</div>
 </section>;
 return <div className="discovery-explore">
  <section className="discovery-interest-picker" aria-label="Recomendações por interesses">
   <div className="discovery-interest-heading"><div>
    <strong>Encontra comunidades à tua medida</strong>
    <p>Escolhe até três temas. Só usamos estas escolhas para ordenar sugestões nesta página.</p>
   </div>{interests.length>0&&<button type="button" onClick={()=>setInterests([])}>Limpar escolhas</button>}</div>
   <div className="discovery-interest-chips">
    {Object.entries(CATEGORY_LABELS).map(([key,label])=><button
     key={key} type="button" onClick={()=>toggleInterest(key)}
     aria-pressed={interests.includes(key)}
     disabled={interests.length>=3&&!interests.includes(key)}
     className={'discovery-interest-chip '+(interests.includes(key)?'is-selected':'')}
    >{label}</button>)}
   </div>
   <small>{recommending?'A encontrar combinações...':recommendationError?'Podes continuar a pesquisar e filtrar as comunidades.':interests.length>0?'Sugestões ordenadas por interesses e exposição equilibrada.':'Comunidades ordenadas para repartir melhor a exposição.'}</small>
   {recommendationError&&<p className="discovery-interest-error" role="status">{recommendationError}</p>}
  </section>
  <div className="discovery-filters">
   <label className="discovery-search"><Search size={17}/><span className="sr-only">Pesquisar comunidades</span>
    <input value={search} onChange={e=>setSearch(e.target.value)} maxLength={80} placeholder="Pesquisar comunidades ou interesses..."/>
   </label>
   <label><span className="sr-only">Categoria</span><select value={category} onChange={e=>setCategory(e.target.value)}>
    <option value="">Todas as categorias</option>
    {Object.entries(CATEGORY_LABELS).map(([id,text])=><option key={id} value={id}>{text}</option>)}
   </select></label>
   <label><span className="sr-only">Idioma</span><select value={language} onChange={e=>setLanguage(e.target.value)}>
    <option value="">Todos os idiomas</option>
    {Object.entries(LANGUAGE_LABELS).map(([id,text])=><option value={id} key={id}>{text}</option>)}
   </select></label>
   <label className="discovery-partners"><input type="checkbox" checked={partner} onChange={e=>setPartner(e.target.checked)}/> Só parceiros</label>
  </div>
  <p className="discovery-count"><SlidersHorizontal size={14}/>{visible.length} {visible.length===1?'comunidade encontrada':'comunidades encontradas'} · Inscrição voluntária · Sem perfis pessoais</p>
  {visible.length>0&&<div className="discovery-collections">
   {renderSection('Destaques da semana','Seleção baseada na exposição equilibrada das comunidades inscritas.',weekly)}
   {interests.length>0&&renderSection('À tua medida','Comunidades ordenadas pelos interesses que escolheste.',visible)}
   {renderSection('Comunidades recentes','Ordenadas por data de registo, quando disponibilizada pela comunidade.',dated)}
   {renderSection('Pequenas comunidades','Apenas servidores com contagem de membros verificada e inferior a 100.',small)}
  </div>}
  <section className="discovery-all" aria-label="Todas as comunidades">
   {visible.length>0&&<h2>Todas as comunidades</h2>}
   {visible.length>0?<div className="discovery-grid">{visible.map(item=><CommunityCard key={item.id} item={item} personalized={interests.length>0}/>)}</div>
  :<div className="discovery-empty"><UsersRound size={26}/>
   <h3>{communities.length===0?'As primeiras comunidades estão a chegar':'Não encontrámos resultados com estes filtros'}</h3>
   <p>{communities.length===0?'Os administradores decidem quando querem aparecer no catálogo. Volta a visitar-nos ou adiciona a tua comunidade.':'Experimenta outra categoria, interesse ou pesquisa.'}</p>
   {communities.length>0&&<button type="button" className="button button-outline button-small" onClick={()=>{setSearch('');setCategory('');setLanguage('');setPartner(false);}}>Limpar filtros</button>}
  </div>}
  </section>
 </div>;
}
