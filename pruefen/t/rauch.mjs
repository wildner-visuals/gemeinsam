import {start} from './h.mjs';
const log=[];const h0=new Date().getHours();for(let i=1;i<9;i++)for(const [h,g] of [[h0,'Kaffee'],[14,'Pause'],[h0,'Kaffee'],[i+8,'']]){const d=new Date();d.setDate(d.getDate()-i);d.setHours(h,i*3,h,i);log.push({t:+d,g});}
const s=new Date();s.setDate(s.getDate()-20);const k=s.toISOString().slice(0,10);
const t=await start('/Volumes/ORICO/Claude/Apps/Rauchfrei',{store:{'rauchfrei.news':'rauchfrei-v9','push.hinweis.v7.Rauchfrei':'1','rauchfrei.v1':{v:1,eingerichtet:true,start:k,startZeit:+s,vorher:20,limit:10,auto:false,schritt:1,tage:7,preis:9,packung:20,log,lust:3,gruende:['Gesundheit']}}});
const g=x=>t.ev(`return document.querySelector('${x}').textContent`);
try{await t.go();console.log(await g('#risiko-text'));await t.shot('r1');await t.tap('[data-view=fortschritt]');
await t.fill('#w-name','Kinoabend');await t.fill('#w-preis','25,50');await t.ev("document.querySelector('#form-wunsch').requestSubmit();return 1");
await t.fill('#w-name','Objektiv');await t.fill('#w-preis','1.200,00');await t.ev("document.querySelector('#form-wunsch').requestSubmit();return 1");
const v=[await g('#f-tage'),await g('#f-geld'),await g('#b-guthaben')];await t.tap('.wunsch [data-act=ja]');console.log(v,'nach Einlösen',await g('#b-guthaben'));await t.sleep(5300);await t.shot('r2');
await t.tap('[data-view=weg]');await t.tap('#btn-plan');await t.ev("document.querySelector('#p-auto').checked=true;document.querySelector('#form-plan').requestSubmit();return 1");await t.sleep(400);console.log('nach Automatik',await g('#f-tage'),await g('#f-geld'),await g('#plan-text'));await t.shot('r3');
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
