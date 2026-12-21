// Ladegröße beim ersten Aufruf (ohne Schriften und YouTube), dazu Ansicht ohne JavaScript
import {start} from './h.mjs';
for(const [w,h] of [[390,844],[1440,900]]){const t=await start('/Volumes/ORICO/Claude/Apps/Wildner-Visuals',{w,h});try{await t.go();await t.sleep(1500);console.log(w,await t.ev("const r=performance.getEntriesByType('resource').filter(x=>x.name.includes('127.0.0.1'));return {dateien:r.length,kB:Math.round(r.reduce((a,x)=>a+x.encodedBodySize,0)/1024)}"));
if(w===390){await t.send('Emulation.setScriptExecutionDisabled',{value:true});await t.go();await t.shot('visuals-ohne-js');}}finally{await t.end();}}
