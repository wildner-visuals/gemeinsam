import {start} from './h.mjs';
const f=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const t=await start('/Volumes/ORICO/Claude/Apps/Bug-Out-Bag',{dark:process.argv[2]==='dark',store:{'push.hinweis.v7.Bug-Out-Bag':'1','bugoutbag.news':'2026-12-17-rechner','bugoutbag.v3':{items:[{id:'a',gruppe:'wasser',name:'Trinkwasser in Flaschen (Liter)',prio:1,soll:20,ort:'Keller',notiz:'',chargen:[{menge:9,verfall:f(20)},{menge:3,verfall:f(400)}]},{id:'b',gruppe:'essen',name:'Konserven',prio:1,soll:5,ort:'',notiz:'',chargen:[{menge:2,verfall:f(-3)}]}]}},init:`window.__b=[];const o=URL.createObjectURL;URL.createObjectURL=b=>{window.__b.push(b);return o.call(URL,b)}`});
try{await t.go();await t.sleep(700);await t.shot('b1');await t.tap('[data-act=kalender]');console.log((await t.ev("return await window.__b.at(-1).text()")).split('\r\n').filter(x=>/UID|SUMM|DTSTART|TRIGG/.test(x)).join(' | '));
await t.tap('.unten [data-view=rechner]');for(let i=0;i<3;i++)await t.tap('[data-plan=personen][data-um="1"]');await t.shot('b2');
for(let i=0;i<6;i++)await t.tap('[data-plan=personen][data-um="-1"]');console.log('Personen min',await t.ev("return JSON.parse(localStorage['bugoutbag.v3']).plan"));
await t.tap('[data-tage="3"]');await t.tap('[data-act=ziele]');await t.tap('.unten [data-view=rechner]');await t.tap('[data-act=ziele]');console.log(await t.ev("return JSON.parse(localStorage['bugoutbag.v3']).items.map(i=>[i.name,i.soll,i.bbk])"));await t.sleep(2500);await t.shot('b3');
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
