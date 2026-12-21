// Agenten-Fabrik: node fabrik.mjs hell|dunkel|desktop
import fs from 'node:fs'; import {start} from './h.mjs';
const art=process.argv[2]||'dunkel', D=art==='desktop', P='fabrik-'+art+'-';
const init=`window.__dl=[];HTMLAnchorElement.prototype.click=function(){__dl.push(this.download)};`+(D?'navigator.canShare=undefined;':`window.__teilen=[];navigator.canShare=d=>!!d.files;navigator.share=async d=>{__teilen.push(d.files[0].name+' '+d.files[0].type+' '+d.files[0].size);if(window.__kaputt)throw new Error('x')};`);
const t=await start('/Volumes/ORICO/Claude/Apps/Agenten-Fabrik',{dark:art!=='hell',init,...(D?{w:1280,h:860}:{})});
const s=(n,f=false)=>t.shot(P+n,f), bis=async(x,ms=60000)=>{const e=Date.now()+ms;while(!(await t.ev(x))){if(Date.now()>e)throw new Error('Zeit: '+x);await t.sleep(150);}};
const png=async n=>{const b=await t.ev(`const b=await (await fetch(document.querySelector('#bildFenster img').src)).arrayBuffer();let r='';for(const x of new Uint8Array(b))r+=String.fromCharCode(x);return btoa(r)`);fs.writeFileSync(new URL('./shots/'+P+n+'.png',import.meta.url),Buffer.from(b,'base64'));};
const texte=()=>t.ev("return [...document.querySelectorAll('.bubble.show,.toast.show')].map(b=>{const r=b.getBoundingClientRect(),s=document.querySelector('#stagebox').getBoundingClientRect();return r.left<s.left-1||r.right>s.right+1||r.top<s.top-1?b.textContent:0}).filter(Boolean)");
try{await t.go();await s('1start');console.log('Start',await t.check());
await t.ev("document.querySelector('#tempo').click();return 1");await t.tap('#introStart');await t.sleep(700);
for(let n=1;n<=8;n++){await bis(`return document.querySelector('#capNum').textContent=='${n}'`);await t.sleep(n==4?1500:n==7?2600:700);await s('schritt'+n);const r=await texte();if(r.length)console.log('ragt raus',n,r);
 if(n==4){await t.ev("document.querySelector('#pause').click();return 1");const a=await t.ev("return document.querySelector('.beltdash').getAnimations().map(a=>a.playState)");console.log('Pause',a);await t.ev("document.querySelector('#pause').click();return 1");}}
await bis("return document.querySelector('#capNum').textContent=='✓'");await t.sleep(400);await s('ende');console.log('Ende',await t.check());
await t.tap('#endeBild');await bis("return !document.querySelector('#bildFenster img').hidden");await t.sleep(300);await s('fenster');await png('PNG-app');console.log('Fenster',await t.check());
if(!D){await t.tap('#bildTeilen');await t.ev('window.__kaputt=1;return 1');await t.tap('#bildTeilen');console.log('geteilt',await t.ev('return [__teilen,__dl]'));}await t.tap('#bildSichern');console.log('geladen',await t.ev("return [__dl,document.querySelector('#bildFenster [role=status]').textContent]"));await t.tap('#bildZu');
// eigene lange Aufgabe, danach Nochmal
await t.fill('#eigenText','Donaudampfschifffahrtsgesellschaftskapitänsfest planen & <b>Musik');await t.tap('#eigen .btn');await t.sleep(1500);await s('eigen');await t.tap('#start');await t.sleep(900);console.log('Nochmal',await t.ev("return document.querySelector('#capText').textContent"));
await t.tap('#alsBild');await bis("return !document.querySelector('#bildFenster img').hidden");await png('PNG-eigen');console.log('Pause bei Bild',await t.ev("return document.querySelector('#stagebox').classList.contains('still')"));await t.tap('#bildZu');
// Quiz: erste Runde eine falsch, zweite alles richtig
let alt=[];for(const R of [0,1]){await t.ev("[...document.querySelectorAll('#quiz>.btn')].pop().click();return 1");await t.sleep(300);const f=[];
 for(let i=0;i<6;i++){f.push(await t.ev("return document.querySelector('#quiz h4').textContent"));if(!R&&!i){await t.ev("document.querySelector('#quiz').scrollIntoView();return 1");await s('quiz-frage');console.log('Quiz',await t.check());}
  await t.tap(`.qa[data-richtig="${!R&&i<2?0:1}"]`);await t.sleep(400);if(!R&&(i==0||i==2))await s('quiz-'+(i?'richtig':'falsch'));await t.tap('#quiz>.btn');}
 await t.sleep(300);await s('quiz-ergebnis'+R);console.log(R,await t.ev("return document.querySelector('#quiz h4').textContent"),'doppelt in Runde',6-new Set(f).size,'aus letzter Runde',f.filter(x=>alt.includes(x)).length);alt=f;}
await t.ev('scrollTo(0,0);return 1');await t.sleep(300);await s('ganz',true);console.log(await t.check(),t.err,[...t.blocked]);
}finally{await t.end();process.exit();}
