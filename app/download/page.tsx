'use client';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Download,Smartphone,Share2,Check,MonitorSmartphone} from 'lucide-react';
import {useLocale} from '../../components/language-selector';
import LanguageSelector from '../../components/language-selector';
import {themes} from '../../lib/plans';
import android from '../../public/android-version.json';

type InstallPrompt=Event & {prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>};

export default function DownloadPage(){
 const {t}=useLocale();
 const [installEvent,setInstallEvent]=useState<InstallPrompt|null>(null);
 const [installed,setInstalled]=useState(false);
 useEffect(()=>{
  const params=new URLSearchParams(window.location.search);
  const requested=params.get('theme');
  const theme=themes.find(x=>x.id===requested)||themes[0];
  const color=params.get('accent');
  const accent=color&&/^#[0-9a-f]{6}$/i.test(color)?color:theme.accent;
  const root=document.documentElement;
  root.dataset.theme=theme.id;
  root.style.setProperty('--paper',theme.paper);
  root.style.setProperty('--ink',theme.ink);
  root.style.setProperty('--theme-side',theme.side);
  root.style.setProperty('--theme-banner',theme.banner);
  root.style.setProperty('--accent',accent);
  const onPrompt=(event:Event)=>{event.preventDefault();setInstallEvent(event as InstallPrompt)};
  const onInstalled=()=>{setInstalled(true);setInstallEvent(null)};
  window.addEventListener('beforeinstallprompt',onPrompt);
  window.addEventListener('appinstalled',onInstalled);
  return ()=>{window.removeEventListener('beforeinstallprompt',onPrompt);window.removeEventListener('appinstalled',onInstalled)};
 },[]);
 async function install(){
  if(!installEvent)return;
  await installEvent.prompt();
  await installEvent.userChoice;
  setInstallEvent(null);
 }
 return <div className="downloadpage">
  <header className="downloadheader">
   <a className="downloadbrand" href="/"><img src="/favicon-mr-v3.svg" width={36} height={36} alt=""/>Meu Ritmo<span className="branddot">®</span></a>
   <LanguageSelector className="mr-language-download"/>
  </header>
  <main className="downloadmain"><section className="mr-download-hero"><div className="mr-download-copy"><span className="downloadebrow">{t('MEU RITMO APP')}</span>
   <h1>{t('Seu espaço, sempre por perto.')}</h1>
   <p className="downloadlead">{t('Use a mesma conta do site para acompanhar seus compromissos, tarefas, notas e finanças no celular.')}</p>
   </div><div className="mr-device-art" aria-hidden="true"><svg viewBox="0 0 580 400" fill="none" aria-hidden="true"><defs><linearGradient id="mrDeviceBg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--theme-banner,var(--paper))"/><stop offset="1" stopColor="var(--accent)" stopOpacity=".23"/></linearGradient></defs><rect x="12" y="12" width="556" height="376" rx="42" fill="url(#mrDeviceBg)" stroke="currentColor" strokeOpacity=".12"/><ellipse cx="290" cy="200" rx="250" ry="135" transform="rotate(-25 290 200)" stroke="currentColor" strokeOpacity=".15"/><ellipse cx="290" cy="200" rx="250" ry="135" transform="rotate(25 290 200)" stroke="currentColor" strokeOpacity=".12"/><g className="mr-device-laptop"><rect x="52" y="66" width="365" height="244" rx="19" fill="var(--ink)"/><rect x="63" y="79" width="343" height="218" rx="10" fill="var(--paper)"/><path d="M63 100h343" stroke="currentColor" opacity=".18"/><circle cx="76" cy="90" r="3" fill="var(--accent)"/><rect x="74" y="115" width="73" height="169" rx="8" fill="var(--theme-banner,var(--paper))"/><g stroke="currentColor" opacity=".5" strokeWidth="3" strokeLinecap="round"><path d="M85 134h41M85 157h45M85 179h33M85 201h42M85 223h31M85 245h35"/></g><rect x="157" y="115" width="238" height="65" rx="11" fill="var(--accent)" opacity=".3"/><path d="M172 137h108M172 151h73M172 164h91" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".65"/><rect x="157" y="190" width="113" height="94" rx="10" fill="var(--theme-banner,var(--paper))"/><rect x="278" y="190" width="117" height="94" rx="10" fill="var(--theme-banner,var(--paper))"/><path d="M171 213h75M171 231h62M171 249h68" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".45"/><path d="M291 266v-19h13v19m8 0v-35h13v35m8 0v-27h13v27m8 0v-44h13v44" fill="var(--accent)" opacity=".65"/><path d="M31 310h408l-14 13H45Z" fill="var(--ink)"/><path d="M187 310h96l-7 6h-82Z" fill="var(--paper)" opacity=".4"/></g><g className="mr-device-phone"><rect x="370" y="105" width="139" height="255" rx="25" fill="var(--ink)"/><rect x="378" y="113" width="123" height="239" rx="19" fill="var(--paper)"/><rect x="420" y="119" width="40" height="6" rx="3" fill="var(--ink)"/><rect x="389" y="144" width="101" height="55" rx="10" fill="var(--accent)" opacity=".35"/><path d="M400 157h62M400 170h47M400 183h55" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".6"/><g stroke="currentColor" strokeOpacity=".45"><rect x="389" y="210" width="101" height="34" rx="7"/><rect x="389" y="251" width="101" height="34" rx="7"/><rect x="389" y="292" width="101" height="34" rx="7"/><path d="m400 225 4 4 7-9m-11 42 4 4 7-9m-11 42 4 4 7-9" stroke="var(--accent)" strokeWidth="2"/><path d="M419 223h56M419 265h52M419 306h46" strokeWidth="3" strokeLinecap="round"/></g><rect x="419" y="339" width="41" height="4" rx="2" fill="var(--ink)" opacity=".5"/></g><circle className="mr-device-spark" cx="487" cy="70" r="8" fill="var(--accent)"/><path d="M523 86v20m-10-10h20" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/></svg></div></section><div className="downloadgrid">
    <section className="downloadcard">
     <div className="downloadicon"><Smartphone size={25}/></div>
     <div className="mr-install-art" aria-hidden="true"><svg viewBox="0 0 360 190" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="181" cy="96" rx="164" ry="65" transform="rotate(-12 181 96)" opacity=".18"/><g transform="translate(115 7)"><rect width="102" height="174" rx="19" fill="var(--ink)"/><rect x="6" y="6" width="90" height="162" rx="14" fill="var(--paper)"/><rect x="15" y="28" width="72" height="37" rx="8" fill="var(--accent)" opacity=".27"/><path d="M26 42h46M26 51h30" opacity=".6"/><path d="M24 85h54M24 104h54M24 123h54" opacity=".35"/><rect x="36" y="12" width="30" height="4" rx="2" fill="var(--ink)"/><rect x="34" y="154" width="34" height="4" rx="2" fill="var(--ink)" opacity=".5"/></g><g className="mr-install-float"><rect x="203" y="79" width="79" height="78" rx="19" fill="var(--theme-banner,var(--paper))"/><path d="M224 102v27h36v-27M242 94v25m-9-9 9 9 9-9" strokeWidth="2.5"/><circle cx="282" cy="42" r="5" fill="var(--accent)" stroke="none"/></g><path d="M77 64v16m-8-8h16M295 137v18m-9-9h18" stroke="var(--accent)"/></svg></div><h2>{t('Aplicativo para Android')}</h2>
     <p>{t('Instale o APK oficial do Meu Ritmo. Entre com a mesma conta utilizada no site.')}</p>
     <a className="downloadprimary" href={android.apkUrl} rel="noreferrer">
      <Download size={19}/>{t('Baixar APK')} <ArrowUpRight size={17}/>
     </a>
     <small>{t('Versão')} {android.versionName} · {t('Android')}</small>
     <p className="downloadhint">{t('O APK é distribuído pelo GitHub. Confira a versão e autorize a instalação apenas se você confia no arquivo.')}</p>
    </section>
    <section className="downloadcard">
     <div className="downloadicon"><MonitorSmartphone size={25}/></div>
     <div className="mr-install-art" aria-hidden="true"><svg viewBox="0 0 360 190" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="180" cy="96" rx="162" ry="65" transform="rotate(12 180 96)" opacity=".18"/><g transform="translate(76 10)"><rect width="100" height="170" rx="20" fill="var(--ink)"/><rect x="6" y="6" width="88" height="158" rx="15" fill="var(--paper)"/><rect x="31" y="12" width="38" height="6" rx="3" fill="var(--ink)"/><rect x="14" y="34" width="72" height="45" rx="9" fill="var(--accent)" opacity=".26"/><path d="M25 49h50M25 60h34M25 94h50M25 108h39" opacity=".5"/><rect x="15" y="133" width="70" height="18" rx="9" fill="var(--theme-banner,var(--paper))"/></g><path className="mr-install-transfer" d="M177 94C205 94 196 57 228 57" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 6"/><g className="mr-install-float"><rect x="215" y="25" width="93" height="93" rx="24" fill="var(--theme-banner,var(--paper))"/><path d="M246 64v24h33V64M263 47v28m-10-18 10-10 10 10" strokeWidth="2.3"/><circle cx="300" cy="132" r="5" fill="var(--accent)" stroke="none"/></g><path d="M51 65v18m-9-9h18M252 146v18m-9-9h18" stroke="var(--accent)"/></svg></div><h2>{t('Instalar como aplicativo')}</h2>
     <p>{t('No iPhone, abra o Meu Ritmo no Safari, toque em Compartilhar e escolha Adicionar à Tela de Início. No Android, o navegador também pode oferecer a instalação.')}</p>
     <a className="downloadsecondary" href="/app">{t('Abrir Meu Ritmo')} <ArrowUpRight size={17}/></a>
     {installEvent&&!installed&&<button type="button" className="downloadinstall" onClick={()=>void install()}><Share2 size={18}/>{t('Instalar neste dispositivo')}</button>}
     {installed&&<p className="downloadinstalled"><Check size={16}/>{t('Aplicativo instalado neste dispositivo.')}</p>}
    </section>
   </div>
   <p className="downloadnotice">{t('O app e o site compartilham a conta e os dados do Meu Ritmo. Os pagamentos e assinaturas dependem das funcionalidades disponíveis no servidor.')}</p>
   <a href="/app" className="downloadback">{t('Voltar ao meu espaço')} <ArrowUpRight size={15}/></a>
  </main>
 </div>;
}
