import QuietIllustration from './quiet-illustration';
export default function ContextIllustration({context}:{context:string}){
 const key=context.toLocaleLowerCase('pt-BR');
 if(/atendimento|suporte/.test(key))return <span className="context-illustration mr-support-art" aria-hidden="true"><svg viewBox="0 0 160 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="80" cy="50" rx="74" ry="33" transform="rotate(-15 80 50)" opacity=".2"/><rect x="38" y="22" width="78" height="57" rx="13" fill="var(--theme-banner,var(--paper))"/><path d="M50 36h52M50 47h38M50 58h47" opacity=".6"/><path d="M35 47v-7a42 42 0 0 1 84 0v7" stroke="var(--accent)" strokeWidth="3"/><rect x="29" y="44" width="13" height="23" rx="5" fill="var(--accent)" stroke="none"/><rect x="112" y="44" width="13" height="23" rx="5" fill="var(--accent)" stroke="none"/><path d="M119 67v8q0 10-11 10H88" stroke="var(--accent)" strokeWidth="2"/><rect x="77" y="81" width="13" height="8" rx="4" fill="var(--accent)" stroke="none"/></svg></span>;
 const kind=/administra|modera|permiss|seguran|senha|privacidade|termos/.test(key)?'security'
 :/perfil|contas|membro/.test(key)?'profile'
 :/histórico|auditoria|lançamento/.test(key)?'records'
 :/cobran|gasto|orçamento|excesso|reembolso|pix|relatório/.test(key)?'finance'
 :/assinatura|código|acesso|desconto|plano|benefício|promo/.test(key)?'plans'
 :/opini|respost|comunidade|espaço/.test(key)?'community'
 :/alarme|aviso|lembrete/.test(key)?'alerts'
 :/estilo|configura|crédito/.test(key)?'style'
 :/nota|recado|criar/.test(key)?'notes'
 :/agenda|compromisso/.test(key)?'agenda'
 :/rotina|tarefa|revisar/.test(key)?'routine'
 :/app|aplicativo/.test(key)?'devices':'welcome';
 return <span className="context-illustration"><QuietIllustration kind={kind}/></span>;
}
