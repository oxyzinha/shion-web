# SHAYON ♡ — website e painel de administração

Website oficial da personagem/bot Discord **Shayon**, com identidade Dark Rose. Projeto Next.js 15, React 19 e TypeScript.

## Abrir a Shayon

- Website: https://app-a9ad77db7684.factorai.cloud
- Guia para instalar o bot: https://app-a9ad77db7684.factorai.cloud/adicionar
- Dashboard: https://app-a9ad77db7684.factorai.cloud/dashboard
- [Convite oficial da Shayon](https://discord.com/oauth2/authorize?client_id=1563985507996934284&scope=bot&permissions=1374661241942)

Para instalar: entra no Discord, escolhe um servidor que tenhas permissão **Gerir Servidor**, confirma as permissões e escreve `!shayon` num canal de texto. O cargo do bot deve ficar acima dos cargos que vais querer atribuir.

## Dashboard autenticado

O acesso funciona por OAuth2 do Discord com os âmbitos `identify guilds`. O servidor web guarda a sessão numa cookie encriptada, HttpOnly e Secure. **Nunca** colocamos o token Discord no JavaScript do browser. O backend do bot verifica, para cada consulta e alteração, as permissões administrativas atuais e se a Shayon está no servidor. Cada configuração é isolada por `guild_id`.

O painel disponibiliza, por servidor:

- Divulgação: participação, modo, anúncio, convite verificado e canal de receção.
- Moderação: spam, links, palavras bloqueadas, logs, timeout e punições progressivas (algumas punições precisam de testes em servidor real).
- Receção: canais, textos, menções, ativação de boas-vindas e despedidas.
- Cargo automático e cargos interativos: escolher **cargos existentes** abaixo do bot na hierarquia.
- Tickets: categoria, canais, cargos de suporte e estado da central.
- Personalidade: automática, fria, provocadora ou fofa. IA gratuita só após chave Groq ser configurada no alojamento do bot.
- Analytics: ativação voluntária, contagens agregadas e retenção até 90 dias.
- Música: volume inicial das **novas sessões**. Comandos de reprodução e fila continuam no Discord.
- Servidor oficial: títulos, descrição e canal das quatro páginas oficiais; publicação e atualização mediante confirmação no site. Mantém os banners e componentes originais.

A rede de divulgação global é acessível **só à proprietária da aplicação Discord**, verificada diretamente no Discord. Os outros administradores gerem exclusivamente os seus servidores.

**Operações ainda feitas com comandos Discord:** publicação/atualização de painéis de tickets e cargos interativos; controlo da fila musical em tempo real; ações de moderação em membros individuais. O website mostra estes limites, sem inventar botões de sucesso.

## Descoberta pública e parcerias (2026-11)

- **Catálogo público**: https://app-a9ad77db7684.factorai.cloud/descobrir — pesquisa por nome, interesse, categoria e idioma, com páginas partilháveis e listagem SEO de servidores opt-in.
- **Parcerias**: https://app-a9ad77db7684.factorai.cloud/parcerias — instruções para usar o modo Divulgação mútua e canais autorizados.
- No dashboard: **Servidor → Comunidade → Divulgação** (ativar a rede, configurar nome, descrição e convite) e **Catálogo público** (ativar publicação voluntária, categoria, idioma e etiquetas).
- Nenhum servidor é publicado automaticamente ao lançar a funcionalidade. Desativar Divulgação ou Catálogo público oculta-o imediatamente.
- **Convite no website** abre através de /api/descobrir/entrar/ID e regista apenas contagens agregadas por dia/servidor. Não mede visitantes únicos nem adesões.
- A Shayon continua a publicar anúncios apenas em canais de parceiros opt-in; mensagens de convite por DM dependem de um clique voluntário.
- Comando de recomendações pessoais: `!shayon descobrir jogos` (ou outras categorias) envia no máximo três sugestões por DM a quem o executar, com limite de frequência.
- O catálogo por si só não garante tráfego: para alcançar novas pessoas, partilhar as páginas públicas de servidores e atrair parceiros externos.

**Privacidade**: o catálogo expõe apenas informação que o administrador escolheu publicar. Não guarda IPs dos visitantes, destinatários de DMs nem histórico de mensagens para fins de publicidade.

## Configuração OAuth2

No [Discord Developer Portal](https://discord.com/developers/applications/1563985507996934284/oauth2), acrescenta o Redirect URI exato:

```text
https://app-a9ad77db7684.factorai.cloud/api/auth/callback/discord
```

As configurações privadas do servidor web incluem:

```dotenv
DISCORD_CLIENT_ID=1563985507996934284
DISCORD_CLIENT_SECRET=DEFINIR_NO_ALOJAMENTO_NUNCA_NO_GITHUB
SHAYON_SESSION_SECRET=CRIAR_ALEATORIO_MIN_32_CARACTERES
SHAYON_SITE_URL=https://app-a9ad77db7684.factorai.cloud
SHAYON_BOT_API_URL=https://app-582c58dcabe4.factorai.cloud
```

**Não guardar uma chave real em `.env.example`, código-fonte, tickets ou prints.** As variáveis `DISCORD_CLIENT_SECRET` e `SHAYON_SESSION_SECRET` são exclusivas do servidor Next.js.

O bot continua no workload **179** com SQLite persistente em `/data/shion.db`; o site está no workload **180**. O site usa endpoints FastAPI autenticados com OAuth em `/api/dashboard/`. Não expor a base SQLite nem o token do bot ao browser.

## Desenvolvimento local

```bash
npm ci --include=dev
cp .env.example .env.local
npm run dev
```

No PowerShell, substitui `cp` por `Copy-Item`. Para build de produção:

```bash
npm run build
npm run start
```

O código principal é mantido no repositório GitHub. A instalação em container do Gaudencio precisa de arranque apropriado do processo Next.js após recriar/reiniciar o container; **estar online agora não equivale a deploy automático e persistente**. Para publicação permanente, configurar o comando de arranque do serviço ou utilizar Vercel ligada ao GitHub.

## Privacidade e limites

O site solicita autorização apenas para identificar a conta e os servidores administráveis. Cada operação valida novamente as permissões no Discord. A IA generativa, se ativada, processa os textos enviados voluntariamente ao comando `!shayon falar`; o plano gratuito do Groq tem limites. Informar os membros antes de ativar IA externa ou Analytics. A política de privacidade jurídica completa ainda precisa dos dados formais da entidade responsável.

Imagens oficiais existentes: `public/shion-icon.png` e `public/shion-banner.png`.


## Catálogo avançado — apresentação pública (2026-11-30)

O catálogo público em `/descobrir` apresenta pesquisa por nome, categoria, idioma,
parceiros e até três interesses. Inclui coleções "À tua medida", "Destaques da semana",
"Comunidades recentes" e "Pequenas comunidades", sempre a partir de dados reais.

- Cada perfil de servidor pode apresentar nome, descrição, categoria, idioma,
  etiquetas, ícone, banner e convite verificado.
- `icon_url` e `banner_url` podem ser configurados no painel autenticado do
  servidor. O backend aceita apenas URLs HTTPS do CDN Discord
  (`cdn.discordapp.com` ou `media.discordapp.net`) cuja pasta corresponda ao
  próprio servidor.
- Quando não há imagem personalizada, a API pode usar a imagem do próprio
  servidor recebida do Gateway Discord, apenas se o servidor tiver ativado
  voluntariamente a listagem. Os dados privados do bot não são publicados.
- `created_at` é a data da primeira publicação conhecida; a secção recente
  só aparece quando houver essa data. `member_count` só aparece se existir
  contagem recente reportada pelo Discord (snapshot até cinco minutos).
- Os destaques são escolhidos pelo motor de exposição equilibrada, com desempate
  semanal; não existe compra de posição nem contagem de membros inventada.
- Desativar a divulgação ou a listagem oculta o perfil e desativa o respetivo
  link de entrada. O clique é registado de forma agregada; não prova adesão.
- As recomendações por DM só são enviadas depois de um comando do utilizador,
  nunca como publicidade automática sem solicitação.

O backend FastAPI correspondente está versionado em
[`oxyzinha/Shayon/host`](https://github.com/oxyzinha/Shayon/tree/main/host)
(repositório privado), e os módulos do bot estão no mesmo repositório.

**Verificação nesta atualização:** testes automáticos do catálogo e do editor
aprovados, build Next.js 15 validado e publicação do website verificada.
O catálogo estava sem servidores públicos inscritos no momento da verificação,
por isso o aspeto com dados reais ainda precisa de uma comunidade opt-in.


## Central de Parcerias (2026-12-07)

A página `/parcerias` inclui uma central autenticada. O acesso utiliza
o mesmo Discord OAuth2 do dashboard, com verificação de `Gerir Servidor`
e presença efetiva da Shayon em cada operação.

Fluxo:
1. O administrador de um servidor com catálogo **opt-in** e divulgação ativa
   pode solicitar uma parceria a outro servidor que tenha optado por aparecer
   publicamente. Até 10 pedidos pendentes por servidor; sem duplicados.
2. O administrador do destino recebe o pedido na sua central, aprova ou
   recusa. Ao aprovar escolhe um canal real do próprio servidor e a frequência
   (6, 12, 24, 48, 72 ou 168 horas). O bot reconfirma no envio as permissões
   para enviar mensagens, anexos e embeds, a inscrição de ambas as comunidades,
   a validade do convite e a pausa global.
3. Um envio aceite é registado em `shayon_partnership_deliveries`, permitindo
   histórico de publicações reais. Há um intervalo mínimo de seis horas entre
   anúncios para o mesmo destino, incluindo a rede de divulgação anterior.
4. Qualquer uma das partes pode cancelar uma parceria. O remetente pode voltar
   a solicitar uma parceria recusada/cancelada após 24 horas.

A central **não** envia DMs publicitárias, não recolhe membros nem promete
entradas garantidas. A entrega depende da presença do bot nos servidores,
das permissões do canal e dos convites válidos.

Implementação: `Shayon/host/shayon_partnerships.py` (API/SQLite),
`Shayon/partnership_delivery.py` (motor assíncrono), componentes
`src/components/partnership-hub.tsx` e
`src/app/api/dashboard/[...path]/route.ts` (proxy OAuth/CSRF).

Os testes isolados usam SQLite descartável, não a base real.


## Assistente de instalação em 3 passos (2026-12-07)

A página `/adicionar` agora inclui um assistente interativo:

1. Convidar a Shayon pelo OAuth de instalação já existente.
2. Após login Discord, consultar `/api/dashboard/summary` para verificar os
   servidores onde a conta tem permissões de gestão e onde o bot está instalado.
   Se ainda não estiver instalado, indicar o convite para o servidor escolhido.
3. Só depois de detetar a instalação, abrir o painel desse servidor por
   `/dashboard?guild=ID`. Indicar o comando `!shayon` e as verificações
   de hierarquia de cargos e permissões de canais.

A verificação do passo 2 confirma a presença do bot e os privilégios
administrativos da conta através do backend; **não confirma todas as
permissões efetivas em cada canal**. Estas continuam a ser verificadas
pelo próprio bot antes das ações de publicação.

O assistente não altera permissões, não instala o bot sem confirmação no Discord
e não consulta os servidores de outras pessoas sem autenticação.
