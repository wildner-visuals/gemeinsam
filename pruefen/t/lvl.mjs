import {start} from './h.mjs';
const iso=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const t=await start('/Volumes/ORICO/Claude/Apps/Level-IRL',{store:{'push.hinweis.v7.Level-IRL':'1','levelirl.v1':JSON.stringify({profile:{name:'Test',avatar:'🦊',sleep:8,schoolDays:5,school:7,way:1,homework:.75,hobby:3,devices:['Handy'],guess:4,dreams:[],goal:3},sessions:[{id:'1',date:iso(0),min:90,dev:'Handy'},{id:'2',date:iso(-1),min:220,dev:'Handy'}],news:'2026-12-17-eltern-quests'})}});
try{await t.go();await t.tap('[data-tab=profile]');await t.sleep(500);
await t.tap('[data-act=goals]');await t.sleep(300);await t.ev("const r=document.getElementById('g-we');r.value=5;r.dispatchEvent(new Event('input'));return 1");await t.shot('s1',false);await t.tap('[data-act=goalSave]');await t.sleep(400);
await t.tap('[data-act=parent]');await t.fill('#p-new','1234');await t.fill('#p-again','1234');await t.tap('[data-act=pinSave]');await t.sleep(400);await t.tap('[data-act=guideOk]');await t.sleep(200);
await t.tap('[data-act=ownNew]');await t.fill('#o-title','Hund <b>ausführen');await t.tap('[data-v="🐕"]');await t.tap('[data-v=einmal]');await t.shot('s2',false);await t.tap('[data-act=ownSave]');await t.sleep(300);await t.shot('s3',false);await t.tap('#sheet-body [data-act=close]');await t.sleep(400);
await t.tap('[data-tab=quests]');await t.sleep(600);await t.tap('.quest .check');await t.sleep(500);await t.shot('s4');
console.log(await t.ev("const s=JSON.parse(localStorage['levelirl.v1']);const L=window.Logic;return [s.own,s.quests,L.pending(s).map(q=>q.title),L.ownQuests(s,L.addDays(L.dayKey(new Date()),1)).length,L.goalOn(s.profile,'2026-12-19'),L.goalOn(s.profile,'2026-12-18')]"));
await t.tap('[data-tab=home]');await t.sleep(700);await t.shot('s5');await t.tap('[data-tab=stats]');await t.sleep(900);await t.shot('s6');await t.tap('[data-tab=profile]');await t.sleep(600);await t.shot('s7');
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
