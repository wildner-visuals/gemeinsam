import {start} from './h.mjs';
const p=n=>String(n).padStart(2,'0'),D=n=>{const d=new Date();d.setDate(d.getDate()-n);return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
const log={};for(let i=0;i<12;i++)if(i!==3)log[D(i)]={a:1,b:i%4?100:60};log[D(1)]={a:1,b:100};log[D(2)]={a:1,b:100};log[D(4)]={a:1,b:100};
const t=await start('/Volumes/ORICO/Claude/Apps/Habit-Tracker',{store:{'habit.news':'habit-v15','push.hinweis.v7.Habit-Tracker':'1','habit.v1':{v:6,routines:[{id:'a',name:'Lesen',emoji:'📚',ziel:1,schritt:1,farbe:'#7aa2ff',kat:'routine'},{id:'b',name:'Liegestütze',emoji:'💪',ziel:100,schritt:20,farbe:'#ff6fb5',kat:'routine'}],log,petName:'Capy',grenze:0,notizen:{[D(1)]:'gut'}}}});
try{await t.go();const s=()=>t.ev("return document.querySelector('#serie').hidden?0:document.querySelector('#serie').textContent");
console.log('Serie (Lücke vor 3 Tagen)',await s());
await t.ev(`const d=JSON.parse(localStorage['habit.v1']);d.ruhe={'${D(3)}':true};localStorage['habit.v1']=JSON.stringify(d);return 1`);await t.go();console.log('mit Ruhetag',await s());
await t.ev("document.querySelector('[data-vorschlag=\"Zink\"]').click();return 1");console.log('nach neuer Routine',await s());
await t.shot('habit1');await t.tap('[data-view=statistik]');await t.sleep(500);await t.shot('habit2');
await t.tap('[data-view=routinen]');await t.tap('[data-edit=a]');await t.tap('[data-wt="2"]');await t.shot('habit3',false);await t.ev("document.querySelector('#form').requestSubmit();return 1");await t.sleep(400);
await t.tap('[data-view=heute]');console.log(await t.ev("return document.querySelector('#pause').textContent+' | '+document.querySelector('#ring-sub').textContent"));
await t.tap('#ruhe');console.log(await t.ev("return document.querySelector('#ring-pct').textContent"));
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
