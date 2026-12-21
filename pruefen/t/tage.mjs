import {start} from './h.mjs'; import fs from 'node:fs';
const t=await start('/Volumes/ORICO/Claude/Apps/Tagebuch',{dark:false,store:{'push.hinweis.v7.Tagebuch':'1','tagebuch.news':'2026-12-17-foto-frage','tagebuch.v1':{entries:[{id:'x1',date:'2026-12-10',title:'Beispiel',text:'Ein Testtext.',mood:'😊',created:1}],settings:{name:'',size:'normal'}}},init:`window.__b=[];const o=URL.createObjectURL;URL.createObjectURL=b=>{window.__b.push(b);return o.call(URL,b)}`});
const setFile=async(sel,f)=>{const {root}=await t.send('DOM.getDocument');const {nodeId}=await t.send('DOM.querySelector',{nodeId:root.nodeId,selector:sel});await t.send('DOM.setFileInputFiles',{nodeId,files:[f]});await t.sleep(900);};
const pic=fs.realpathSync('/Volumes/ORICO/Claude/Apps/Tagebuch/icons/icon-512.png');
try{await t.go();await t.shot('g1');await t.tap('[data-act=frageStart]');console.log(await t.ev("return [document.querySelector('#text').value,document.activeElement.id]"));
await t.ev("const e=document.querySelector('#text');e.value+='Meine Antwort.';e.dispatchEvent(new Event('input',{bubbles:true}));return 1");await setFile('#fotoDatei',pic);await t.shot('g2');
await t.ev("const b=document.querySelector('[data-act=speichern]');b.click();b.click();return 1");await t.sleep(800);await t.shot('g3');
console.log(await t.ev("return JSON.parse(localStorage['tagebuch.v1']).entries.map(e=>[e.id,e.foto,Object.keys(e).join()])"), await t.ev("return localStorage['tagebuch.v1'].length"));
await t.tap('[data-to=list]');await t.sleep(400);await t.shot('g4');
await t.tap('[data-to=settings]');await t.tap('[data-act=exportieren]');await t.sleep(400);const s=await t.ev("return await window.__b.at(-1).text()");fs.writeFileSync('shots/tb.json',s);
await t.tap('[data-act=alleLoeschen]');console.log('weg',await t.ev("return [JSON.parse(localStorage['tagebuch.v1']).entries.length]"));await setFile('#datei',process.cwd()+'/shots/tb.json');
console.log('zurück',await t.ev("const d=JSON.parse(localStorage['tagebuch.v1']).entries;return [d.length,d.map(e=>!!e.foto),'bild' in d[0]||'bild' in d[1],(await Fotos.hole(d.find(e=>e.foto).id)).slice(0,22)]"));
console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
