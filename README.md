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


## Catálogo avançado — apresentação pública

A página `/descobrir` apresenta pesquisa por texto, categoria, idioma, parceiros e até três interesses. A página tem agora cartões com banner/ícone opcionais e coleções "À tua medida", "Comunidades recentes" e "Pequenas comunidades".

- **Dados existentes:** `id`, `name`, `description`, `category`, `category_label`, `language`, `language_label`, `tags`, `partner`, `match_reason`.
- **Dados opcionais preparados na interface:** `banner_url`, `icon_url` (URLs HTTPS de `cdn.discordapp.com` ou `media.discordapp.net`), `created_at` (data válida) e `member_count` (número real de membros).
- As coleções por data e dimensão **não aparecem** sem os dados correspondentes na API. O fallback visual usa inicial do nome e fundo Dark Rose, sem apresentar imagens inventadas.
- O editor existente permite editar visibilidade, categoria, idioma e etiquetas. Para permitir **gravar** banners/logótipos personalizados, é necessário implementar primeiro campos, validação e persistência no backend autenticado. Não adicionar campos editáveis que o backend ignore.
- A entrada na comunidade continua a usar o endpoint próprio de redirecionamento que contabiliza aberturas agregadas, sem alegar adesões.
- Não enviar DMs de divulgação sem pedido explícito do destinatário.

**Validação pendente:** compilar Next.js em ambiente de desenvolvimento, testar o catálogo com API disponível, confirmar imagens, permissões e deploy. Alterações no GitHub por si só não garantem atualização do serviço alojado.
