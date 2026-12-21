import {start} from './h.mjs'; import fs from 'node:fs';
const n=new Date(), iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const e=[];for(let i=5;i>=1;i--){e.push({id:'a'+i,art:i>3?'erhalten':'zurueck',datum:iso(new Date(n.getFullYear(),n.getMonth()-i,10)),betrag:i>3?50000:5000,notiz:i==5?'Testnotiz (Klammer) für ü und ß, etwas länger damit umgebrochen wird':'',von:'Pan',ts:i});}
const data={eintraege:e,kredit:{start:e[2].datum,rate:5000,tag:Math.min(28,n.getDate()+2)}};
const t=await start('/Volumes/ORICO/Claude/Apps/Unterstuetzungs-App',{dark:process.argv[2]!=='hell',store:{'push.hinweis.v7.Unterstützung':'1','unterstuetzung.news':'2026-12-17-rate-pdf','unterstuetzung-v1':data,'unterstuetzung-v1.sync':{at:'x',dirty:false},'sb-session-unterstuetzung':{access:'test',refresh:'test',exp:4e9,email:'pan@haushalt.local'}},
 init:`window.__b=[];const o=URL.createObjectURL;URL.createObjectURL=b=>{window.__b.push(b);return o(b)};HTMLAnchorElement.prototype.click=function(){}`,
 mock:(u,q)=>u.includes('supabase.co')?{body:q.method==='GET'?[{data,updated_at:'x'}]:[{updated_at:'x'}]}:null});
const g=x=>t.ev(`return document.querySelector('${x}')?.textContent`);
const last=async f=>{const b=await t.ev(`const b=window.__b.at(-1);if(!b)return '';const u=new Uint8Array(await b.arrayBuffer());let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s)`);fs.writeFileSync(f,Buffer.from(b,'base64'));};
try{await t.go();await t.sleep(900);console.log(await g('.rate'));await t.shot('u1');await t.tap('[data-rate]');console.log('Betrag',await t.ev("return document.querySelector('#f-betrag').value+' '+document.querySelector('.seg .on').textContent"));await t.shot('u2',false);
await t.tap('#f-save');await t.sleep(500);console.log('nach Zahlung Karte:',await g('.rate'));await t.tap('[data-tab=mehr]');await t.shot('u3');await t.tap('#b-pdf');await last('shots/u.pdf');await t.tap('#k-kal');await last('shots/u.ics');
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
