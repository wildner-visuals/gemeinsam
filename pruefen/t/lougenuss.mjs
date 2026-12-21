// Lougenuss: Formular, Fragen, Galerie, Überlauf. Aufruf: node lougenuss.mjs [schrift]  (schrift = echte Webschriften laden)
import {start} from './h.mjs'; import assert from 'node:assert/strict';
const dir='/Volumes/ORICO/Claude/Apps/Lougenuss',schrift=process.argv.includes('schrift');
const tag=n=>{const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
for(const [g,w,h] of [['handy',390,844],['pc',1280,900],['klein',320,640],['tablet',820,1180]]){
 const t=await start(dir,{w,h,dark:false});
 const bild=async(n,sel)=>{const r=await t.ev(`const r=document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();return {x:0,y:r.top+scrollY,width:innerWidth,height:r.height,scale:1}`);const x=await t.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:r});(await import('node:fs')).writeFileSync(new URL(`./shots/lougenuss-${g}-${n}.png`,import.meta.url),Buffer.from(x.data,'base64'));};
 const text=()=>t.ev("return document.querySelector('#text').value"),sicht=s=>t.ev(`const e=document.querySelector('${s}');return !!e&&e.getClientRects().length>0`);
 try{
  if(schrift)await t.send('Fetch.disable');
  await t.go();if(schrift)await t.sleep(1500);
  await t.ev("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager');return 1");await t.sleep(1300);
  await bild('kopf','.hero');await bild('angebot','#angebot');await bild('stimmung','.mood');await bild('galerie','#galerie');await bild('ablauf','#ablauf');await bild('ueber','#ueber');await bild('fragen','#fragen');
  console.log(g,JSON.stringify(await t.check()));
  // leer
  await t.tap('#anfrage .abschluss .btn');assert.equal(await sicht('#ergebnis'),false);
  assert.equal(await t.ev("return [...document.querySelectorAll('.fehler:not([hidden])')].length"),3);
  assert.equal(await t.ev("return document.activeElement.name"),'anlass');await bild('form-leer','#kontakt');
  // Fehler im Einzelnen
  await t.tap('[name=anlass][value=anderer]');assert.equal(await sicht('#anlassText'),true);
  await t.fill('#datum',tag(-1));assert.match(await t.ev("return document.querySelector('#e-datum').textContent"),/vorbei/);
  await t.fill('#datum','2206-01-01');assert.match(await t.ev("return document.querySelector('#e-datum').textContent"),/Jahr/);
  for(const x of ['0','-3','2,5','1.250','zwölf','1e2']){await t.fill('#personen',x);assert.match(await t.ev("return document.querySelector('#e-personen').textContent"),/ganze Zahl/,x);}
  // normal
  await t.tap('[name=anlass][value=Geburtstag]');await t.fill('#datum',tag(2));assert.equal(await sicht('#h-datum'),true);
  await t.fill('#datum',tag(80));assert.equal(await sicht('#h-datum'),false);await t.fill('#personen','12');await t.tap('[name=dazu][value=Filzdetails]');
  await t.fill('#wuensche','Schokolade und Kirsche,\n\nein Fuchs als Figur');await t.fill('#name','Test Person');
  await t.tap('#anfrage .abschluss .btn');await t.sleep(700);assert.equal(await sicht('#ergebnis'),true);const n=await text();if(g==='handy')console.log(n);
  assert.match(n,/Allergien: keine Angabe/);assert.doesNotMatch(n,/null|undefined|false/);await bild('form-fertig','#kontakt');await t.shot(`lougenuss-${g}-fertig`,false);
  // Text folgt der Änderung; Kopieren über beide Wege
  await t.fill('#allergien','Haselnuss');assert.match(await text(),/Haselnuss/);
  await t.ev("window.__k='';Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async x=>{window.__k=x}}});return 1");await t.tap('#kopieren');
  assert.equal(await t.ev('return window.__k'),await text());assert.match(await t.ev("return document.querySelector('#stand').textContent"),/Kopiert/);
  await t.ev("navigator.clipboard.writeText=async()=>{throw 1};window.__e=0;const a=document.execCommand.bind(document);document.execCommand=c=>{window.__e++;return a(c)};return 1");await t.tap('#kopieren');
  assert.equal(await t.ev('return window.__e'),1);await t.ev("document.execCommand=()=>false;return 1");await t.tap('#kopieren');assert.match(await t.ev("return document.querySelector('#stand').textContent"),/von Hand/);
  await t.fill('#personen','');assert.equal(await sicht('#ergebnis'),false);
  // sehr lang, echtes Einfügen beachtet maxlength
  await t.tap('[name=anlass][value=anderer]');await t.tap('[name=uebergabe][value=Lieferung]');await t.tap('[name=dazu][value=Blüten]');await t.fill('#personen','999');
  for(const s of ['#wuensche','#allergien','#anlassText','#ort','#name']){await t.fill(s,'');await t.ev(`document.querySelector('${s}').focus();return 1`);await t.send('Input.insertText',{text:'Donaudampfschifffahrtsgesellschaft'.repeat(40)});}
  await t.tap('#anfrage .abschluss .btn');await t.sleep(600);const l=await text();console.log('länge',l.length);assert.ok(l.length<=1000);assert.equal(await sicht('#z-wuensche'),true);await bild('form-lang','#kontakt');
  assert.equal(await t.ev('return document.documentElement.scrollWidth<=innerWidth'),true);
  await t.tap('#datumOffen');assert.match(await text(),/steht noch nicht fest/);
  // nichts gespeichert, nichts in der Adresse
  assert.deepEqual(await t.ev("return [localStorage.length,document.cookie,location.search]"),[0,'','']);
  // Kontrast und Tippflächen mit offenem Formular
  await t.ev("document.querySelectorAll('details').forEach(d=>d.open=true);return 1");console.log(g,'offen',JSON.stringify(await t.check()));
  console.log('kleine Felder',await t.ev("return [...document.querySelectorAll('.wahl label,.haken,summary,footer a')].map(e=>[e.textContent.trim().slice(0,12),Math.round(e.getBoundingClientRect().height)]).filter(x=>x[1]<44)"));
  // Tastatur: Enter im Feld schickt ab, Galerie mit Enter, Pfeil, Escape
  const key=async(k,c,v)=>{for(const type of ['keyDown','keyUp'])await t.send('Input.dispatchKeyEvent',{type,key:k,code:c||k,windowsVirtualKeyCode:v,...(k==='Enter'&&type==='keyDown'?{text:'\r'}:{})});await t.sleep(250)};
  await t.fill('#personen','0');await t.ev("document.querySelector('#name').focus();return 1");await key('Enter','Enter',13);assert.equal(await t.ev('return document.activeElement.id'),'personen');
  await t.ev("document.querySelector('.gallery .bild:nth-child(5)').focus();return 1");await key('Enter','Enter',13);assert.equal(await t.ev("return document.querySelector('.lightbox').open"),true);
  await key('ArrowRight','ArrowRight',39);assert.match(await t.ev("return document.querySelector('.lb-zahl').textContent"),/^1 von 5/);await t.sleep(400);await t.shot(`lougenuss-${g}-gross`,false);
  for(let i=0;i<5;i++)await key('Tab','Tab',9);assert.equal(await t.ev("return document.activeElement===document.body||!!document.activeElement.closest('.lightbox')"),true);
  await key('Escape','Escape',27);assert.equal(await t.ev("return document.querySelector('.lightbox').open"),false);assert.equal(await t.ev("return document.activeElement.matches('.bild')"),true);
  // Ziehen zum Aktualisieren: mit begonnenem Formular aus, frisch geladen an; Einblenden beim echten Scrollen
  const ziehe=()=>t.ev("scrollTo({top:0,behavior:'instant'});document.activeElement.blur();const m=(y,a)=>{const o=new Touch({identifier:1,target:document.body,clientX:100,clientY:y});document.body.dispatchEvent(new TouchEvent(a,{bubbles:true,touches:a==='touchend'?[]:[o],changedTouches:[o]}))};m(10,'touchstart');m(60,'touchmove');const h=[...document.body.children].find(e=>e.getAttribute('aria-live')==='polite');const s=h.textContent;m(60,'touchend');return s");
  assert.equal(await ziehe(),'');await t.go();assert.match(await ziehe(),/ziehen/);
  const H=await t.ev('return document.documentElement.scrollHeight');for(let y=0;y<H;y+=h*0.6){await t.ev(`scrollTo({top:${y},behavior:'instant'});return 1`);await t.sleep(80);}
  assert.equal(await t.ev("return document.querySelectorAll('.reveal:not(.in)').length"),0);
  await t.go('agb.html');await t.sleep(schrift?900:0);console.log(g,'agb',JSON.stringify(await t.check()));await t.shot(`lougenuss-${g}-agb`,false);
  console.log(g,'Fehler',t.err,[...t.blocked]);assert.equal(t.err.length,0);
 }finally{await t.end();}
}
console.log('alles bestanden');
