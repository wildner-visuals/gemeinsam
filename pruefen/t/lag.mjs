import {start} from './h.mjs';
const ago=d=>new Date(Date.now()-d*864e5).toISOString(), P=(id,name,icon,stock,threshold,group,x={})=>({id,name,icon,stock,threshold,group,codes:[],...x});
const data={products:[P('m','Handschuhe M','🧤',9,2,'Handschuhe'),P('l','Handschuhe L','🧤',1,2,'Handschuhe'),P('w','Wasser','💧',30,1,'Getränke',{pack:12}),P('k','Küchenrolle','🧻',40,4,'Papier & Hygiene'),P('f','Händedesinfektion (Flasche für unterwegs)','🧴',60,10,'Desinfektion')],log:[]};
const L=(d,id,delta,s=0)=>data.log.push({t:new Date(Date.now()-d*864e5+s*1000).toISOString(),id,name:id,icon:'x',delta});
L(28,'m',-5);L(20,'m',-5);L(10,'m',-5);L(3,'m',-5);L(2,'m',-5);L(2,'m',5,30); L(27,'k',-2);L(5,'k',-2);L(9,'f',-1); data.log.sort((a,b)=>b.t.localeCompare(a.t));
const t=await start('/Volumes/ORICO/Claude/Apps/Lager',{dark:process.argv[2]!=='hell',store:{'push.hinweis.v7.Lager':'1','lager.v1.news':'2026-12-17-reichweite','lager.v1':JSON.stringify(data),'lager.v1.base':JSON.stringify(data)},init:"navigator.share=async o=>{window.__s=o.text}",
mock:(u,q)=>u.includes('supabase.co')?{body:q.method==='GET'?[{data,updated_at:'x'}]:[{updated_at:'x'}]}:null});
try{await t.go();await t.sleep(1300);await t.shot('l1');await t.tap('.tile[data-id=m]');await t.sleep(300);await t.shot('l2',false);await t.tap('#btn-close');
await t.tap('[data-view=view-manage]');await t.fill('#pin-input','1234');await t.tap('#pin-btn');await t.sleep(300);await t.shot('l3');await t.tap('#btn-order');console.log(await t.ev('return window.__s'));console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
