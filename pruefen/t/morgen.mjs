import {start} from './h.mjs';
const p=n=>String(n).padStart(2,'0'),dk=o=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()+o);return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
const D=new Date().getDay(),g=(id,text,o,x={})=>({id,text,bereich:'tag',periode:dk(o),erledigt:false,erstellt:+id.slice(1),...x});
const ziele=[g('a1','Mails beantworten',0,{erinnert:true,uhr:'07:00',dauer:120}),g('a2','Blumen gießen und die Kräuter auf dem Balkon zurückschneiden',0,{verschoben:2}),g('a3','Sport',0,{routine:'r1'}),g('a4','Wäsche',0,{routine:'r2'}),
 g('a5','Liegengeblieben',-3),g('a6','Müll alt',-9,{routine:'r3'}),g('a7','Müll neu',-2,{routine:'r3'}),g('a8','Schon fertig',-1,{erledigt:true}),{id:'w1',text:'Wochenziel',bereich:'woche',periode:'2026-KW01',erledigt:false,erstellt:9}];
const R=(id,text,regel,z=dk(0))=>({id,text,bereich:'tag',regel,zuletzt:z});
const routinen=[R('r1','Sport','taeglich'),R('r2','Wäsche','wt'+D),R('r3','Müll','wt'+((D+5)%7),dk(-2))];
const t=await start('/Volumes/ORICO/Claude/Apps/To-Do-App',{store:{'ziele.news':'ziele-v8','push.hinweis.v7.To-Do-App':'1','ziele.v1':{ziele,routinen,beginn:'08:00'}}});
const z=async id=>(await t.ev("return JSON.parse(localStorage['ziele.v1']).ziele")).find(x=>x.id===id);let f=0;
const ok=(n,b)=>{console.log(b?'ok  ':'FEHL',n);if(!b)f++};const M=dk(1),H=dk(0);
try{await t.go();
ok('aus: nichts geholt',(await z('a5')).periode===dk(-3));
await t.shot('morgen-0');
await t.tap('[data-id=a1] [data-act=morgen]');let a=await z('a1');ok('a1 morgen',a.periode===M&&!a.erinnert&&a.verschoben===1);
await t.shot('morgen-1');await t.shot('morgen-toast',false);
await t.tap('#toast button');a=await z('a1');ok('rückgängig',a.periode===H&&a.erinnert===true&&!a.verschoben);
await t.tap('[data-id=a3] [data-act=morgen]');ok('täglich bleibt',(await z('a3')).periode===H);
await t.tap('#alle-morgen');ok('alle',(await z('a1')).periode===M&&(await z('a4')).periode===M&&(await z('a3')).periode===H);
console.log(await t.ev("return document.querySelector('#toast').textContent"));
await t.tap('[data-id=a1] [data-act=holen]');a=await z('a1');ok('doch heute',a.periode===H&&a.verschoben===0);
await t.tap('#auto-morgen');ok('auto holt',(await z('a5')).periode===H&&(await z('a7')).periode===H&&(await z('a6')).periode===dk(-9)&&(await z('w1')).periode==='2026-KW01');
await t.go();ok('Schalter bleibt',await t.ev("return document.querySelector('#auto-morgen').checked"));
ok('nicht erneut gezählt',(await z('a5')).verschoben===1);
await t.sleep(900);await t.shot('morgen-2');console.log(await t.check(),t.err);console.log('Fehler',f);
}finally{await t.end()}
