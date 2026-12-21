import {start} from './h.mjs'; import {spawn} from 'node:child_process'; import fs from 'node:fs';
// Echter Testserver mit erfundenen Personen; Bilder werden im Browser gemalt
const D='/Volumes/ORICO/Claude/Apps/Foto-Challenge', OHNE=process.argv[2]==='ohne';
const n=(()=>{const a=Date.UTC(2026,10,23),b=new Date();return Math.floor((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-a)/6048e5)})();
const M=['Test','Muster','Probe'].map((name,i)=>({id:'m'+i,name})); const photos=[],imgs={}; let ideas=[{id:'i1',member:'m1',title:'Spiegelung im Alltag',hint:'Zeig etwas doppelt.',votes:2,voted:false},{id:'i2',member:'m0',title:'Frühstück',hint:'',votes:1,voted:true}],calls=[];
for(let w=n;w>=-20;w--)M.forEach((m,i)=>{if((w+i)%4||w===n&&i<2)photos.push({id:`p${w}_${i}`,member:m.id,week:w,caption:i?'':'Kurzer Satz',at:'x',hearts:i,hearted:false});});
const P=photos.filter(p=>p.week>=0);
const t=await start(D,{store:{wb_token:'t','wochenbild.news':'2026-12-17-collage','push.hinweis.v7.Foto-Challenge':'1'},
mock:(u,q)=>{const f=u.split('/rpc/')[1],a=q.postData?JSON.parse(q.postData):{};if(!f)return null;if(q.method==='OPTIONS')return {body:{}};calls.push(f);
 if(f==='wb_state')return {me:'m0',week:n,first_week:'2026-11-23',now:new Date().toISOString(),deadline:new Date(Date.now()+3*864e5).toISOString(),shrink:[],full:false,members:M,photos:P};
 if(f==='wb_images')return {images:Object.fromEntries(a.p_ids.map(i=>[i,globalThis.B[(i.length*7+i.charCodeAt(1)+i.charCodeAt(i.length-1))%6]]))};
 if(f==='wb_comments')return {comments:[]};
 if(OHNE&&f.startsWith('wb_idea'))return {status:404,body:{code:'PGRST202'}};
 if(f==='wb_ideas')return {ideas,picks:{'1':{title:'Lieblingsplatz',hint:'Wo du am liebsten sitzt.',name:'Muster'}}};
 if(f==='wb_idea_add'){if(a.p_title.length<3)return{error:'idea_title'};ideas.push({id:'i9',member:'m0',title:a.p_title,hint:a.p_hint,votes:1,voted:true});return {id:'i9'};}
 if(f==='wb_idea_vote'){const i=ideas.find(x=>x.id===a.p_id);i.voted=!i.voted;i.votes+=i.voted?1:-1;return{ok:true};}
 return {ok:true};}});
const c=async x=>console.log(x,JSON.stringify(await t.check()));
globalThis.B=[]; 
try{
 await t.send('Page.navigate',{url:'about:blank'});await t.sleep(300);
 for(let i=0;i<6;i++)B.push((await t.ev(`const c=document.createElement('canvas');c.width=${i%2?640:480};c.height=${i%2?480:640};const x=c.getContext('2d'),g=x.createLinearGradient(0,0,c.width,c.height);g.addColorStop(0,'hsl(${i*57} 45% 62%)');g.addColorStop(1,'hsl(${i*57+60} 40% 25%)');x.fillStyle=g;x.fillRect(0,0,999,999);x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(${150+i*40},260,${70+i*12},0,7);x.fill();return c.toDataURL('image/jpeg',.8).split(',')[1]`)));
 await t.go();await t.sleep(1200);await t.shot('w1');await c('woche');
 await t.ev("document.querySelector('.ideas').scrollIntoView();return 1");await t.tap('.ideas .wide-btn');await t.sleep(400);await t.shot('w2',false);await c('vorschlag');
 await t.fill('#idea-title','ab');await t.tap('.sheet [type=submit]');console.log(await t.ev("return document.querySelector('.sheet .form-error').textContent"));
 await t.ev("navigator.share=async d=>{window.G=d.text};return 1");await t.fill('#idea-title','Schatten  an der Wand');await t.fill('#idea-hint','Nur der Schatten');await t.tap('.sheet [type=submit]');await t.sleep(500);console.log(await t.ev("return [window.G||null,document.querySelectorAll('.idea-list li').length,!!document.querySelector('.sheet')]"));
 if(!OHNE){await t.tap('.vote');await t.sleep(400);console.log(await t.ev("return document.querySelector('.idea-list').innerText"));}
 await t.tap('nav button:nth-child(2)');await t.sleep(900);await t.shot('w3');await c('album');await t.tap('.collage-card');await t.sleep(900);await t.shot('w4',false);await c('collage');
 await t.tap('.sheet .switch button:nth-child(2)');await t.sleep(700);fs.writeFileSync(new URL('./shots/w5.png',import.meta.url),Buffer.from((await t.ev("return document.querySelector('.collage').toDataURL('image/png').split(',')[1]")),'base64'));
 console.log(await t.ev("return [document.querySelector('.sheet p').textContent,[1,2,3,7,52,156].map(n=>WBCollage.layout(n,960,1008,14)).map(l=>l.cols+'x'+l.rows).join(' '),WB.weekYear('2026-11-23',5),WB.weekYear('2026-11-23',6),WB.weekRange('2026-11-23',0),WB.weekRange('2026-11-23',1)]"));
 await t.tap('.sheet .row button:last-child');await t.tap('nav button:nth-child(3)');await t.sleep(1300);await t.shot('w6');await c('erfolge');console.log(calls.filter(x=>x==='wb_ideas').length,t.err,[...t.blocked]);
}finally{await t.end();}
