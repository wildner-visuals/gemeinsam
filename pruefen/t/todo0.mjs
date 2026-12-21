import {start} from './h.mjs';
const t=await start('/Volumes/ORICO/Claude/Apps/To-Do-App',{store:{'ziele.news':'ziele-v6'}});
try{await t.go();await t.fill('#neu','Mails beantworten\nEinkaufen');await t.tap('#hinzu');await t.shot('todo0');console.log(await t.check(),t.err,[...t.blocked]);}finally{await t.end();}
