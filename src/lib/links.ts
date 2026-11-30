/** Convite oficial gerado com o ID público da Shayon e permissões sem Administrador. */
export const SHAYON_CLIENT_ID='1563985507996934284';
export const SHAYON_PERMISSIONS='1374661241942';
export const SHAYON_INVITE='https://discord.com/oauth2/authorize?client_id='+
 SHAYON_CLIENT_ID+'&scope=bot&permissions='+SHAYON_PERMISSIONS;
export function inviteTo(guildId?:string){
 if(!guildId || !/^[0-9]{16,21}$/.test(guildId))return SHAYON_INVITE;
 return SHAYON_INVITE+'&guild_id='+encodeURIComponent(guildId);
}

/** Convite para o servidor de suporte/comunidade (não é o convite OAuth do bot). */
const communityInvite = (process.env.NEXT_PUBLIC_SHAYON_DISCORD_SERVER_URL || process.env.NEXT_PUBLIC_COMMUNITY_URL || 'https://discord.gg/gHh6Vh26').trim();
export const SHAYON_DISCORD_SERVER_URL = /^https:\/\/(?:discord\.gg|discord\.com\/invite)\/[a-zA-Z0-9-]+\/?$/.test(communityInvite)
 ? communityInvite
 : null;
