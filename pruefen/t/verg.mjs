import {start} from './h.mjs';
const t=await start('/Volumes/ORICO/Claude/Apps/Vergissmeinnicht',{dark:process.argv[2]==='dark',store:{'push.hinweis.v7.Vergissmeinnicht':'1','vergissmeinnicht.news':'2026-12-17-gewicht-vorlage'}});
const D=()=>t.ev("return JSON.parse(localStorage['vergissmeinnicht.v1']).trips.map(x=>[x.place,x.items.length,x.items.filter(i=>i.packed).length,x.items.find(i=>i.name=='Socken')?.qty,x.items.find(i=>i.name=='Kamera')?.g,x.limit])");
try{await t.go();await t.tap('[data-act=new]');await t.fill('#place','Testort');await t.fill('#from','2027-01-10');await t.fill('#to','2027-01-13');await t.tap('[data-group=travel][data-key=flug]');await t.tap('[data-group=extras][data-key=foto]');await t.tap('[data-act=create]');await t.sleep(900);
await t.tap('.item .tick');await t.tap('.gewicht summary');await t.shot('v1');
const id=await t.ev("return JSON.parse(localStorage['vergissmeinnicht.v1']).trips[0].items.find(i=>i.name=='Kamera').id");await t.tap(`[data-act=item][data-id="${id}"]`);await t.fill('#itemG','9000');await t.shot('v2',false);await t.tap('[data-act=closeItem]');await t.ev('scrollTo(0,0);return 1');await t.shot('v3',false);console.log(await t.ev("return document.querySelector('.gewicht summary').innerText"),await D());
await t.tap('[data-act=copy]');await t.fill('#place','Zweiter Ort');await t.fill('#to','2026-12-31');await t.shot('v4');await t.tap('[data-act=create]');await t.sleep(900);console.log(await D());
await t.tap('[data-act=home]');await t.shot('v5');console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
