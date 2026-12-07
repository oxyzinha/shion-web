import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
export const metadata={title:'Próximas melhorias',description:'O estado real do desenvolvimento da Shayon: disponível, a validar e por configurar.'};
const phases=[
 {label:'DISPONÍVEL',title:'Descoberta e gestão',content:'Catálogo público opt-in, recomendações por interesses, distribuição equilibrada, central de pedidos de parcerias com aprovação, assistente de instalação em três passos, tickets, cargos, receção, AutoMod e painel autenticado.'},
 {label:'A VALIDAR',title:'Fiabilidade de ponta a ponta',content:'Validação com administradores reais dos pedidos de parceria e da entrega em canais autorizados, hierarquia de cargos, áudio entre servidores e publicação de mensagens oficiais. A aplicação confirma instalação, mas as permissões por canal exigem testes no Discord.'},
 {label:'PENDENTE DE CONFIGURAÇÃO',title:'Estabilidade e inteligência',content:'Arranque automático do website quando o alojamento reinicia; configuração das credenciais Groq para respostas generativas; acompanhamento externo de disponibilidade.'},
 {label:'EM PLANEAMENTO',title:'Parcerias e expansão',content:'Medição mais rigorosa de entradas atribuídas, alertas operacionais avançados, novas opções da personalidade e preparação da candidatura à App Directory quando forem cumpridos os requisitos. Sem data prometida.'},
];
export default function Page(){return <main className="wrap">
 <section className="subhero"><div className="eyebrow">SHAYON · DESENVOLVIMENTO</div>
  <h1>O que vem <em>a seguir.</em></h1>
  <p>Um resumo transparente: funcionalidades disponíveis, verificações que faltam e dependências externas.</p>
 </section>
 <div className="page-body timeline">{phases.map(item=><section key={item.label} className="timeline-item">
  <div className="eyebrow">{item.label}</div><h3>{item.title}</h3><p>{item.content}</p>
 </section>)}
 <Link className="text-link" href="/atualizacoes">Consultar atualizações <ArrowRight size={16}/></Link>
 </div>
 </main>}
