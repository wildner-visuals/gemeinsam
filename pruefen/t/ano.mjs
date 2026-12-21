import {start} from './h.mjs';
const d=new Date(), p=n=>String(n).padStart(2,'0'), z=x=>x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate());
const geb=process.argv[3]||z(new Date(d.getFullYear(),d.getMonth()-10,d.getDate()-6)); // erfunden
const data={geburt:geb,meilensteine:[{id:'a',titel:'Erster Zahn',datum:z(new Date(d.getFullYear(),d.getMonth()-3,4)),notiz:'Testnotiz'},{id:'b',titel:'Dreht sich',datum:z(new Date(d.getFullYear(),d.getMonth()-5,20))}],vorsorge:{u5:{datum:z(new Date(d.getFullYear(),d.getMonth()-4,4))}},erinnerungen:[],ideen:[]};
const t=await start('/Volumes/ORICO/Claude/Apps/Anouk-App',{dark:process.argv[2]!=='hell',store:{'push.hinweis.v7.Anouk':'1','anouk.news':'2026-12-17-wachsen','anouk-popup':JSON.stringify({monat:z(d),woche:z(d)}),'anouk-v1':JSON.stringify(data),'anouk-v1.sync':JSON.stringify({at:'x',dirty:false}),'sb-session-anouk':JSON.stringify({access:'test',refresh:'test',exp:4e9,email:'pan@haushalt.local'})},
mock:(u,q)=>u.includes('supabase.co')?{body:q.method==='GET'?[{data,updated_at:'x'}]:[{updated_at:'x'}]}:null});
try{await t.go();await t.sleep(1500);await t.shot('n1');await t.tap('[data-tab=wachsen]');await t.sleep(600);await t.shot('n2');
await t.tap('[data-vs=i11]');await t.sleep(500);await t.shot('n3',false);await t.ev("closeSheet();return 1");await t.sleep(300);
await t.tap('[data-vs=u6]');await t.sleep(300);await t.fill('#vTermin',z(new Date(d.getFullYear(),d.getMonth(),d.getDate()+5)));await t.fill('#vZeit','09:30');await t.tap('#vSpeichern');await t.sleep(400);
console.log(await t.ev("return [JSON.stringify(state.vorsorge),document.querySelector('[data-vs=u6]').innerText]"));
await t.tap('[data-wt=meilen]');await t.sleep(600);await t.shot('n4');await t.tap('[data-msneu]');await t.sleep(400);await t.shot('n5',false);await t.ev("closeSheet();return 1");await t.sleep(300);
await t.tap('[data-tab=kalender]');await t.sleep(500);await t.shot('n6');
console.log(await t.ev(`state.geburt='2025-01-31';geburtSetzen();return vorsorgeListe().map(v=>v.id+' '+iso(v.von)+' '+iso(v.bis)+(v.t?' | '+iso(v.tvon)+' '+iso(v.tbis):'')).concat(alterAm('2025-02-28'),alterAm('2025-03-01'),alterAm('2026-01-31'),alterAm('2025-01-31'))`));
await t.ev("state.geburt='';geburtSetzen();go('wachsen');return 1");console.log(await t.ev("return document.querySelector('#view').innerText"));
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
