// Eisberg-App: node eisberg.mjs <Vorsilbe> [bilder] – alle Folien in 7 Größen, Bedienung, Überlauf, Tippflächen, Kontrast
import {start} from './h.mjs';
const D='/Volumes/ORICO/Claude/Schule/Eisbergmodell Station', v=process.argv[2]||'neu', bilder=process.argv[3]==='bilder';
const G={handy:[390,844],klein:[360,640],hoch:[820,1180],quer:[1180,820],mini:[1024,768],pc:[1440,900],kipp:[844,390]};
const CUT=`const s=document.querySelector('.slide.active'),r=s.getBoundingClientRect(),o=[];const st=getComputedStyle(s);
 for(const e of s.querySelectorAll('*')){if(e.closest('svg')&&e.tagName!=='svg'||e.matches('details:not([open])>p'))continue;const b=e.getBoundingClientRect();if(!b.width||!b.height)continue;if(b.left<-1||b.right>innerWidth+1||(innerWidth>760&&innerHeight>560&&(b.top<r.top-1||b.bottom>r.bottom+1)))o.push((e.className.baseVal??e.className)||e.tagName)}
 return {scroll:s.scrollHeight-s.clientHeight,raus:[...new Set(o)].slice(0,6)}`;
for(const [n,[w,h]] of Object.entries(G)){
  const t=await start(D,{w,h});
  try{await t.go();const N=await t.ev('document.querySelectorAll(".slide").length');const f=[];
    for(let i=0;i<N;i++){
      await t.ev(`show(${i},-1);document.querySelectorAll('details').forEach(d=>d.open=false);return 1`);await t.sleep(1300);
      const c=await t.ev(CUT), k=await t.check();
      if((w>760&&h>560&&c.scroll>0)||c.raus.length||k.ueberlauf||k.klein.length||k.kontrast.length)f.push([i+1,JSON.stringify(c),JSON.stringify(k)]);
      if(bilder)await t.shot(`eisberg-${v}-${n}-${String(i+1).padStart(2,'0')}`,false);
      if(await t.ev(`const d=document.querySelector('.slide.active details');if(!d)return 0;d.open=true;return 1`)){await t.sleep(600);const m=await t.ev(CUT);
        if((w>760&&h>560&&m.scroll>0)||m.raus.length)f.push([i+1,'offen',JSON.stringify(m)]);
        if(bilder)await t.shot(`eisberg-${v}-${n}-${String(i+1).padStart(2,'0')}x`,false);}
    }
    console.log(n,w+'x'+h,f.length?'\n  '+f.map(x=>x.join(' ')).join('\n  '):'ok','Fehler:',t.err,[...t.blocked]);
  }finally{await t.end();}
}
// Bedienung
const t=await start(D,{w:390,h:844});const ok=(n,x)=>console.log(x?'ok  ':'FEHLT',n);
try{await t.go();const Z='document.getElementById("count").textContent',cur=async()=>+(await t.ev(Z)).split('/')[0];
  const on=()=>t.ev(`return [...document.querySelectorAll('.slide.active .r')].filter(e=>e.classList.contains('on')).length`);
  ok('Start auf 1, Zurück gesperrt',await cur()===1&&await t.ev('document.getElementById("prev").disabled')&&await on()===0);
  await t.tap('#next');ok('1. Tipp deckt auf',await cur()===1&&await on()>0);
  await t.tap('#next');ok('2. Tipp blättert, Infos noch verdeckt',await cur()===2&&await on()===0);
  await t.tap('#prev');ok('Zurück',await cur()===1&&await on()>0);
  for(let i=0;i<60&&await cur()<14;i++)await t.tap('#next');ok('bis 14 durchgeblättert',await cur()===14);
  ok('Lösungen beim Ankommen verdeckt',await on()===0&&await t.ev(`return [...document.querySelectorAll('.slide.active .r')].every(e=>+getComputedStyle(e).opacity===0)`));
  const key=async k=>{await t.send('Input.dispatchKeyEvent',{type:'keyDown',key:k});await t.send('Input.dispatchKeyEvent',{type:'keyUp',key:k});await t.sleep(300)};
  await t.tap('#home');ok('Zum Start',await cur()===1);
  await key('ArrowRight');await key('ArrowRight');ok('Pfeil rechts',await cur()===2);await key('ArrowLeft');ok('Pfeil links',await cur()===1);
  const wisch=async(a,b)=>{await t.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a,y:400}]});await t.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:(a+b)/2,y:400}]});await t.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await t.sleep(400);await t.ev(`const e=document.querySelector('.slide.active');return 1`)};
  await t.tap('#home');await wisch(330,60);ok('Wischen deckt auf',await on()>0);await wisch(330,60);ok('Wischen blättert',await cur()===2);
  await t.ev('show(9,-1);return 1');await t.sleep(700);
  ok('Aufgabe 1 ohne Vorauswahl',await t.ev(`return document.querySelectorAll('.choice .sel').length===0`));
  await t.ev(`document.querySelectorAll('.choice').forEach((c,i)=>c.children[i%2].click());return 1`);
  ok('je Zeile eine Auswahl',await t.ev(`return [...document.querySelectorAll('.choice')].every(c=>c.querySelectorAll('.sel').length===1)`));
  if(bilder){await t.sleep(400);await t.shot(`eisberg-${v}-auswahl`,false);}
  await t.ev('show(10,-1);return 1');await t.fill('#a2','Testnotiz');ok('Notiz gespeichert',await t.ev(`localStorage.getItem('eisberg-a2')==='Testnotiz'`));
  await t.go();ok('Notiz nach Neuladen da',await t.ev(`document.getElementById('a2').value==='Testnotiz'`));
  await t.tap('#home');ok('Zum Start leert Notiz und Auswahl',await t.ev(`!localStorage.getItem('eisberg-a2')&&!document.querySelector('.choice .sel')`));
  await t.ev('show(1,-1);return 1');await t.tap('.slide.active summary');ok('Mehr Infos öffnet, Folie bleibt',await cur()===2&&await t.ev(`document.querySelector('.slide.active details').open`));
  ok('Zoom gesperrt',await t.ev(`/user-scalable=no/.test(document.querySelector('meta[name=viewport]').content)`));
  await t.ev('show(5,-1);return 1');await t.sleep(500);await t.ev(`const s=document.querySelector('.slide.active');s.scrollTop=9999;return 1`);
  ok('Handy: Ende erreichbar',await t.ev(`const s=document.querySelector('.slide.active'),d=s.querySelector('details');return d.getBoundingClientRect().bottom<=s.getBoundingClientRect().bottom+1`));
  await t.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await t.sleep(200);
  ok('Weniger Bewegung: keine Animation',await t.ev(`return document.getAnimations().filter(a=>a.playState==='running').length===0`));
  console.log('Fehler:',t.err);
}finally{await t.end();}
