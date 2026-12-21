import {start} from './h.mjs';
const t=await start('/Volumes/ORICO/Claude/Apps/To-Do-App',{store:{'ziele.news':'ziele-v7','push.hinweis.v7.To-Do-App':'1','ziele.v1':{ziele:[{id:'x1',text:'Alt offen',bereich:'tag',periode:'2026-12-01',erledigt:false,erstellt:1}],beginn:'08:00'}}});
const db=()=>t.ev("return JSON.parse(localStorage['ziele.v1'])");
try{await t.go();await t.fill('#neu','Mails beantworten\nBlumen gießen');await t.tap('#hinzu');
await t.ev("window.__k=null;window.kalenderTermine=(a,b)=>{__k=kalenderText(a)};return 1");
await t.tap('#liste .punkt:nth-child(2) [data-act=einst]');await t.fill('#einst-uhr','23:58');await t.fill('#einst-regel','taeglich');await t.shot('todo-sheet',false);
await t.tap('#einst-kalender');console.log(await t.ev('return __k'));
let d=await db();console.log(JSON.stringify(d.routinen),d.ziele.length);
// nächster Tag: zuletzt zurücksetzen -> genau ein neues Ziel
await t.ev("const d=JSON.parse(localStorage['ziele.v1']);d.routinen[0].zuletzt='2026-12-01';d.ziele=d.ziele.filter(z=>!z.routine);d.ziele.push({id:'alt',text:'verpasst',bereich:'tag',periode:'2026-12-02',erledigt:false,erstellt:2,routine:'q'});localStorage['ziele.v1']=JSON.stringify(d);return 1");
await t.go();await t.go();d=await db();console.log('nach Neustart',d.ziele.filter(z=>z.routine&&z.id!='alt').length,'früher:',await t.ev("return document.querySelector('#frueher-titel').textContent"));
await t.sleep(400);await t.shot('todo1');console.log(await t.check(),t.err,[...t.blocked]);
await t.tap('[data-rweg]');console.log('Routinen',(await db()).routinen.length);
}finally{await t.end();}
