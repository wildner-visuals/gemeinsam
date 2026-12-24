// Testhelfer: startet Dateiserver + Chrome headless (leeres Profil), sperrt alles außer localhost
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import {spawn} from 'node:child_process';
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.webmanifest':'application/manifest+json','.json':'application/json'};
export async function start(dir,{w=390,h=844,dark=true,store={},init='',mock=null}={}){
  const root=path.resolve(dir);
  const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]); if(p.endsWith('/'))p+='index.html'; const f=path.join(root,p);
    if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r);});
  await new Promise(a=>srv.listen(0,'127.0.0.1',a)); const port=srv.address().port;
  const prof=fs.mkdtempSync(path.join(os.tmpdir(),'apptest-'));
  const ch=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+prof,'--no-first-run','--hide-scrollbars','about:blank'],{stdio:['ignore','ignore','pipe']});
  // Test-Chrome nie verwaist zurücklassen, auch bei Fehler oder Abbruch (Fable-Check 4.3)
  process.once('exit',()=>ch.kill()); for(const z of ['SIGINT','SIGTERM','SIGHUP'])process.once(z,()=>process.exit(1));
  const ws=await new Promise((a,b)=>{let s='';ch.stderr.on('data',d=>{s+=d;const m=s.match(/ws:\/\/\S+/);if(m)a(m[0]);});setTimeout(()=>b(new Error('chrome')),20000)});
  const dp=new URL(ws).port; const tabs=await (await fetch(`http://127.0.0.1:${dp}/json`)).json();
  const s=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl); await new Promise(a=>s.onopen=a);
  let id=0; const wait=new Map(), err=[], blocked=new Set();
  const send=(method,params={})=>new Promise((a,b)=>{const i=++id;wait.set(i,[a,b]);s.send(JSON.stringify({id:i,method,params}));});
  s.onmessage=async e=>{const m=JSON.parse(e.data); if(m.id){const [a,b]=wait.get(m.id);wait.delete(m.id);m.error?b(new Error(m.error.message)):a(m.result);return;}
    if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
    if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')err.push('console: '+m.params.args.map(a=>a.value||a.description).join(' '));
    if(m.method==='Page.javascriptDialogOpening')send('Page.handleJavaScriptDialog',{accept:true,promptText:globalThis.PROMPT??undefined});
    if(m.method==='Fetch.requestPaused'){const u=m.params.request.url; if(u.startsWith(`http://127.0.0.1:${port}/`)||/^(data|blob|about):/.test(u))return send('Fetch.continueRequest',{requestId:m.params.requestId}).catch(()=>{});
      const x=mock&&mock(u,m.params.request); if(x!=null&&x!==false)return send('Fetch.fulfillRequest',{requestId:m.params.requestId,responseCode:x.status||200,responseHeaders:[{name:'content-type',value:'application/json'},{name:'access-control-allow-origin',value:'*'},{name:'access-control-allow-headers',value:'*'}],body:Buffer.from(JSON.stringify(x.body??x)).toString('base64')}).catch(()=>{});
      blocked.add(new URL(u).host); send('Fetch.failRequest',{requestId:m.params.requestId,errorReason:'BlockedByClient'}).catch(()=>{});}
  };
  await send('Page.enable');await send('Runtime.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*'}]});
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:true});
  await send('Emulation.setTouchEmulationEnabled',{enabled:true});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'}]});
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`try{delete Navigator.prototype.serviceWorker}catch(e){};if(!sessionStorage.__i){sessionStorage.__i=1;const s=${JSON.stringify(store)};for(const k in s)localStorage.setItem(k,typeof s[k]==='string'?s[k]:JSON.stringify(s[k]));}\n${init}`});
  const o={port,err,blocked,send, sleep:t=>new Promise(a=>setTimeout(a,t)),
    async go(p=''){await send('Page.navigate',{url:`http://127.0.0.1:${port}/${p}`});await o.sleep(900);},
    async ev(x){const r=await send('Runtime.evaluate',{expression:`(async()=>{${x.includes('return')?x:'return '+x}})()`,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||'ev');return r.result.value;},
    async tap(sel){await o.ev(`const e=document.querySelector(${JSON.stringify(sel)});if(!e)throw new Error('fehlt: '+${JSON.stringify(sel)});e.scrollIntoView({block:'center'});e.click();return 1`);await o.sleep(350);},
    async fill(sel,v){await o.ev(`const e=document.querySelector(${JSON.stringify(sel)});if(!e)throw new Error('fehlt: '+${JSON.stringify(sel)});e.value=${JSON.stringify(v)};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return 1`);},
    async shot(n,full=true){let clip; if(full){const H=await o.ev('return document.documentElement.scrollHeight');clip={x:0,y:0,width:w,height:Math.min(H,3200),scale:1};} const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:!!full,...(clip?{clip}:{})});fs.writeFileSync(new URL('./shots/'+n+'.png',import.meta.url),Buffer.from(r.data,'base64'));},
    // Grundprüfung: Überlauf, kleine Tippflächen, Kontrast unter 4.5
    async check(){return o.ev(`const W=innerWidth,out={ueberlauf:document.documentElement.scrollWidth>W?document.documentElement.scrollWidth:0,klein:[],kontrast:[]};
      const L=c=>{const a=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};const P=s=>(s.match(/[\\d.]+/g)||[]).map(Number);
      for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(!r.width||!r.height||c.visibility==='hidden'||+c.opacity===0)continue;
        if(e.matches('button,a,select,input:not([type=hidden])')&&(r.height<40||r.width<32)&&!e.closest('p,li,footer'))out.klein.push((e.id||e.className||e.tagName)+' '+Math.round(r.width)+'x'+Math.round(r.height));
        if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())){let b=null,p=e,img=false;while(p){const s=getComputedStyle(p);if(s.backgroundImage!=='none'){img=true;break}const q=P(s.backgroundColor);if(q.length>=3&&(q[3]===undefined||q[3]>.95)){b=q;break}p=p.parentElement}
          if(b&&!img){const f=P(c.color);if(f[3]===undefined||f[3]>.95){const x=L(f),y=L(b),k=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);const big=parseFloat(c.fontSize)>=24;if(k<(big?3:4.5))out.kontrast.push(e.textContent.trim().slice(0,22)+' '+k.toFixed(1))}}}}
      out.klein=[...new Set(out.klein)].slice(0,12);out.kontrast=[...new Set(out.kontrast)].slice(0,12);return out`);},
    async end(){try{s.close()}catch{}ch.kill();srv.close();srv.closeAllConnections?.();await o.sleep(300);fs.rmSync(prof,{recursive:true,force:true,maxRetries:5,retryDelay:200});}};
  return o;
}
