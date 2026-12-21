// Wildner Visuals: Galerie-Filter, Großansicht, Anfrage. Aufruf: node visuals.mjs [h|q|s|d]. Öffnet kein Mailprogramm.
import {start} from './h.mjs';
const G={h:[390,844],q:[844,390],s:[320,640],d:[1440,900]};
const ok=(n,b,x='')=>console.log(b?'ok    ':'FEHLER',n,x);
for(const n of process.argv[2]?[process.argv[2]]:Object.keys(G)){
 const [w,h]=G[n]; console.log('---',n,w+'x'+h);
 const t=await start('/Volumes/ORICO/Claude/Apps/Wildner-Visuals',{w,h,init:"addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^=\"mailto:\"]');if(a){e.preventDefault();window.__mail=a.href}},true);"});
 const key=async k=>{for(const type of ['keyDown','keyUp'])await t.send('Input.dispatchKeyEvent',{type,key:k,code:k,windowsVirtualKeyCode:{Escape:27,ArrowRight:39,ArrowLeft:37,Tab:9,Enter:13}[k],...(k==='Enter'&&type==='keyDown'?{text:'\r'}:{})});await t.sleep(250);};
 const bilder=()=>t.ev("for(const i of document.querySelectorAll('img[loading]'))i.loading='eager';document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));await new Promise(r=>setTimeout(r,900));return 1");
 try{
  await t.go(); await t.shot('visuals-start-'+n,false);
  await t.ev("document.querySelector('#galerie').scrollIntoView({behavior:'instant'});return 1");await t.sleep(1500);await t.shot('visuals-galerie-'+n,false);
  for(const f of ['alle','natur','menschen','stadt','unterwegs','oben','details','film']){
   await t.ev(`document.querySelector('[data-filter=${f}]').click();return 1`);
   const r=await t.ev("const v=[...document.querySelectorAll('.masonry figure')].filter(f=>!f.hidden),W=document.querySelector('.masonry').getBoundingClientRect(),z={};v.forEach(f=>{const r=f.getBoundingClientRect();(z[Math.round(r.top)]??=[]).push(r)});const R=Object.values(z);return {n:v.length,reihen:R.length,h:R.map(r=>Math.round(r[0].height)),luecke:Math.max(...R.map(r=>Math.round(W.right-r.at(-1).right))),text:document.querySelector('.filter-stand').textContent,zahl:+document.querySelector('[aria-pressed=true] .zahl').textContent}");
   ok('Filter '+f,r.n===r.zahl&&(r.luecke<=2||f==='film'),JSON.stringify(r));
   if(['natur','film','menschen'].includes(f)){await bilder();await t.shot('visuals-'+f+'-'+n,false);}
  }
  await t.ev("document.querySelector('[data-filter=alle]').focus();return 1");await key('ArrowRight');await key('Enter');
  ok('Tastatur-Filter',await t.ev("return document.querySelector('[aria-pressed=true]').dataset.filter")==='natur');
  await t.ev("document.querySelector('.masonry figure:not([hidden]) button').focus();return 1");await key('Enter');await t.sleep(500);
  const g=()=>t.ev("const d=document.querySelector('dialog');return d.open?d.querySelector('.gross-text').innerText.replace('\\n',' | '):'zu'");
  ok('Groß offen',(await g()).endsWith('1 / 7'),await g());await t.shot('visuals-gross-'+n,false);
  await key('ArrowLeft');ok('blättert rückwärts',(await g()).endsWith('7 / 7'));await key('ArrowRight');await key('ArrowRight');ok('blättert vor',(await g()).endsWith('2 / 7'));
  for(let i=0;i<5;i++)await key('Tab');ok('Fokus bleibt im Fenster',await t.ev("return !document.activeElement.closest('main')"));
  await key('Escape');ok('Escape schließt',await g()==='zu'&&await t.ev("return document.activeElement.querySelector('img').alt===[...document.querySelectorAll('.masonry figure:not([hidden]) img')][1].alt"));
  await t.ev("document.querySelector('[data-filter=film]').click();document.querySelector('[data-video]').click();return 1");await t.sleep(800);ok('Holz-Film läuft',await t.ev("const v=document.querySelector('dialog video');return !v.error&&v.readyState>1"));await t.shot('visuals-film-gross-'+n,false);
  await t.ev("document.querySelector('.zu').click();return 1");await t.sleep(200);ok('Film gestoppt',await t.ev("return !document.querySelector('dialog video')"));
  await t.ev("document.querySelector('[data-filter=alle]').click();return 1");
  // Startbilder und übrige Abschnitte ansehen
  if(n==='h'||n==='d'){for(const i of [1,2,3,4]){await t.ev(`scrollTo({top:0,behavior:'instant'});const s=[...document.querySelectorAll('.hero-slide')];s.forEach((e,k)=>{const b=e.getAttribute('data-bg');if(b)e.style.backgroundImage='url('+b+')';e.style.transition='none';e.style.opacity=k===${i}?1:0});return 1`);await t.sleep(700);await t.shot('visuals-start'+i+'-'+n,false);}
   await bilder();for(const s of ['film','foto-video','bearbeitung','apps','holz','kontakt']){await t.ev(`document.getElementById('${s}').scrollIntoView({behavior:'instant'});return 1`);await t.sleep(700);await t.shot('visuals-abschnitt-'+s+'-'+n,false);}}
  // Anfrage
  await t.ev("document.querySelector('a.weiter[data-art^=Holz]').click();return 1");ok('Art vorgewählt',await t.ev("return document.getElementById('f-art').value")==='Holz & Lasergravur');
  await t.fill('#f-art','');await t.tap('#anfrage [type=submit]');
  ok('leer: 3 Fehler, keine Mail',await t.ev("return [...document.querySelectorAll('.fehler:not([hidden])')].length===3&&!window.__mail&&document.activeElement.id==='f-name'"));await t.sleep(900);await t.shot('visuals-leer-'+n,false);
  await t.fill('#f-name','   ');await t.tap('#kopieren');ok('nur Leerzeichen abgelehnt',await t.ev("return document.getElementById('mailtext').hidden"));
  await t.fill('#f-name','Jörg Müßig & Söhne');await t.fill('#f-art','Holz & Lasergravur');await t.fill('#f-termin','Mitte März + flexibel');await t.fill('#f-ort','Köln?');await t.fill('#f-text','Grüße aus Köln!\n\n100 % Öl & Äpfel #1 = schön 🌲');await t.tap('#anfrage [type=submit]');
  let m=await t.ev('return window.__mail');const u=new URL(m),q=s=>decodeURIComponent(u.search.match(new RegExp('[?&]'+s+'=([^&]*)'))[1]);
  ok('Adresse',u.pathname==='wildnervisuals@gmail.com');ok('Betreff',q('subject')==='Anfrage Holz & Lasergravur von Jörg Müßig & Söhne',q('subject'));
  ok('Umbrüche %0D%0A, Umlaute, Zeichen',m.includes('%0D%0A%0D%0A100%20%25%20%C3%96l%20%26')&&!/[+ ]/.test(u.search)&&q('body').includes('🌲')&&!/[^\r]\n/.test(q('body')));
  console.log(m);await t.shot('visuals-mail-'+n,false);
  await t.tap('#kopieren');console.log('kopieren:',await t.ev("return document.getElementById('mail-meldung').textContent"));
  await t.fill('#f-name','W'.repeat(80));await t.fill('#f-ort','Ö'.repeat(120));await t.fill('#f-text',('äöü '.repeat(749)+'abc🌲').slice(0,3000));await t.tap('#anfrage [type=submit]');
  m=await t.ev('return window.__mail');ok('sehr lang: Hinweis, gültiger Link',m.length>2000&&await t.ev("return !document.getElementById('mail-lang').hidden"),m.length);decodeURIComponent(m);await t.shot('visuals-lang-'+n,false);
  ok('nichts gespeichert',await t.ev("return Object.keys(localStorage).length===0&&!document.cookie&&!location.search"));
  await bilder();const c=await t.check();ok('Grundprüfung',!c.ueberlauf&&!c.kontrast.length,JSON.stringify(c));
  await t.ev("document.querySelector('.logo').click();return 1");await t.sleep(1800);ok('Logo führt nach oben',await t.ev('return scrollY')===0);
  ok('keine Konsolenfehler',!t.err.length,t.err.join('; '));console.log('gesperrt:',[...t.blocked].join(', '));
  await t.go('agb.html');const a=await t.check();ok('AGB',!a.ueberlauf&&!a.kontrast.length,JSON.stringify(a));if(n!=='q')await t.shot('visuals-agb-'+n,false);
 }catch(e){console.log('ABBRUCH',e.message)}finally{await t.end();}
}
