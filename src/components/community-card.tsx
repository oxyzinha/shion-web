import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import type {Community} from '@/components/discovery-browser';

export function safeDiscordImage(value?:string|null):string|null{
 if(!value)return null;
 try{
  const url=new URL(value);
  if(url.protocol!=='https:' || !['cdn.discordapp.com','media.discordapp.net'].includes(url.hostname))return null;
  return url.href;
 }catch{return null;}
}
export function CommunityCard({item,personalized=false}:{item:Community;personalized?:boolean}){
 const banner=safeDiscordImage(item.banner_url);
 const icon=safeDiscordImage(item.icon_url);
 return <article className="discovery-card discovery-card-rich">
  <Link href={'/descobrir/'+encodeURIComponent(item.id)} className="discovery-card-banner" aria-label={'Ver perfil de '+item.name}>
   {banner?<img src={banner} alt="" loading="lazy"/>:<span className="discovery-card-banner-fallback" aria-hidden="true">✦</span>}
  </Link>
  <div className="discovery-card-content">
   <div className="discovery-card-identity">
    <div className="discovery-card-symbol" aria-hidden="true">{icon?<img src={icon} alt=""/>:item.name.slice(0,1).toUpperCase()}</div>
    <div className="discovery-card-meta"><span>{item.category_label}</span><span>{item.language_label}</span>{item.partner&&<span>Parceira</span>}</div>
   </div>
   <h3><Link href={'/descobrir/'+encodeURIComponent(item.id)}>{item.name}</Link></h3>
   {personalized&&item.match_reason&&<span className="discovery-match">{item.match_reason}</span>}
   <p>{item.description}</p>
   {item.tags.length>0&&<div className="discovery-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>}
   <a className="discovery-join" href={'/api/descobrir/entrar/'+encodeURIComponent(item.id)} target="_blank" rel="noopener noreferrer">
    Entrar na comunidade <ArrowUpRight size={16}/>
   </a>
  </div>
 </article>;
}
