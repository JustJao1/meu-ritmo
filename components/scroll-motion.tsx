'use client';
import {useEffect} from 'react';
export default function ScrollMotion(){
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches)return;
  const selectors=['.landing #como .features article','.landing #planos .plancard','.landing .featurestrip','.landing #planos>h2','.landing .publicfooter','.mr-artwork-v3 .content > .mr-page-scene','.mr-artwork-v3 .content > .mr-today-summary','.mr-artwork-v3 .todaygrid > div > section','.mr-artwork-v3 .routinegroup','.mr-artwork-v3 .notesgrid .note','.mr-artwork-v3 .financesummary','.mr-artwork-v3 .finance-totals','.dialog .settingsgroup','.dialog .listbutton','.dialog .accountsummary','.adminmain .adminscope','.adminmain .memberrow','.adminmain .adminsectionintro','.adminmain .admintabbar','.downloadpage .downloadcard','.downloadpage .mr-install-steps','.downloadpage .downloadnotice','.downloadpage .mr-download-hero','.landing #como>h2','.landing .herovisual','.landing .planprinciples','.mr-artwork-v3 .content > .toolbar','.mr-artwork-v3 .content > .monthgrid','.mr-artwork-v3 .content > .calendarcolumns','.mr-artwork-v3 .content > .routinedays','.mr-artwork-v3 .emptycompact','.dialog .settingspanel>.quiet-illustration','.adminmain .adminheading','.adminmain .adminsearch'].join(',');
  const seen=new WeakSet<Element>();
  const io=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('mr-scroll-arrive');io.unobserve(entry.target);}}},{threshold:.06});
  const pending=new Set<Element>();
  function register(el:Element){if(seen.has(el)||!el.isConnected)return;seen.add(el);const bounds=el.getBoundingClientRect();if(bounds.top<window.innerHeight*.75&&bounds.bottom>0&&!el.closest('.dialog'))return;io.observe(el);}
  function scan(root:Element){if(!root.isConnected)return;if(root.matches(selectors))register(root);root.querySelectorAll(selectors).forEach(register);}
  let frame=0;const observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node instanceof Element)pending.add(node);if(pending.size&&!frame)frame=requestAnimationFrame(()=>{frame=0;const roots=Array.from(pending);pending.clear();for(const root of roots){if(!roots.some(other=>other!==root&&other.contains(root)))scan(root);}});});
  observer.observe(document.body,{childList:true,subtree:true});scan(document.body);
  return ()=>{observer.disconnect();io.disconnect();pending.clear();if(frame)cancelAnimationFrame(frame);};
 },[]);
 return null;
}
