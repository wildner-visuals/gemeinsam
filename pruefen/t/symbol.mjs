// node symbol.mjs <Ordner unter Apps>...: rechnet icons/icon.svg randlos in apple-touch-icon (180), icon-192 und icon-512 um
// Randlos, weil iOS die Ecken selbst rundet und durchsichtige Ecken schwarz füllt.
import {start} from './h.mjs'; import fs from 'node:fs';
for(const a of process.argv.slice(2)){const d='/Volumes/ORICO/Claude/Apps/'+a,svg=fs.readFileSync(d+'/icons/icon.svg','utf8').replace(/(<rect[^>]*?) rx="\d+"/,'$1');
 fs.writeFileSync(d+'/icons/icon.svg',svg); const t=await start(d);
 try{await t.go('manifest.webmanifest');for(const [n,g] of [['apple-touch-icon',180],['icon-192',192],['icon-512',512]]){
  const u=await t.ev(`const i=new Image();i.src='data:image/svg+xml;base64,${Buffer.from(svg.replace('<svg ','<svg width="512" height="512" ').replace(/(<svg width="512" height="512" [^>]*?) width="\d+"( height="\d+")?/,'$1')).toString('base64')}';await i.decode();const c=document.createElement('canvas');c.width=c.height=${g};c.getContext('2d').drawImage(i,0,0,${g},${g});return c.toDataURL('image/png')`);
  fs.writeFileSync(`${d}/icons/${n}.png`,Buffer.from(u.split(',')[1],'base64'));}console.log(a,'ok')}finally{await t.end()}}
