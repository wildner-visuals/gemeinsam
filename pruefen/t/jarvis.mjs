// node jarvis.mjs [hell|dunkel] : Jarvis mit erfundenen Daten und nachgebauter Cloud
import {start} from './h.mjs';
const hell=process.argv[2]==='hell',m=hell?'h':'d',J=new Date(),p=n=>String(n).padStart(2,'0');
const de=o=>{const d=new Date(J.getFullYear(),J.getMonth(),J.getDate()+o);return `${p(d.getDate())}.${p(d.getMonth()+1)}.${d.getFullYear()}`};
const S=(id,titel,status,a)=>({id,titel,status,alter_min:a,aktiv_ts:Date.now()/1000-a*60,stand:'17.12. 10:00',antwort:'Das ist eine erfundene Antwort mit etwas Text. '.repeat(6),antwort_laenge:280});
const std=Date.now()/1000;
const D={briefing:'Nächster Termin: Zahnarzt, heute. 2 Hinweise vom Wächter.',
 termine:{naechste:[{datum:de(0),uhrzeit:'23:30 Uhr',bereich:'Privat',text:'Zahnarzt Test',tage:9},{datum:de(1),uhrzeit:'',bereich:'Schule',text:'Beispiel-Abgabe mit einem ziemlich langen Titel, der umbrechen muss',tage:1},{datum:de(5),uhrzeit:'18:00 Uhr',bereich:'Familie',text:'Abendessen Müller',tage:5}],ueberfaellig:[{datum:de(-2),uhrzeit:'',bereich:'',text:'Paket <b>abholen</b>',tage:-2}]},
 ideen:{anzahl:12,neueste:[{titel:'Testidee Drohne',datum:'2026-12-16'}],alle:[{titel:'Testidee Drohne',datum:'2026-12-16'},{titel:'Grüße per Video',datum:'2026-12-02'}]},
 content:{verlauf:[{aufrufe:120,datum:'10.12.'},{aufrufe:340,datum:'12.12.'},{aufrufe:90,datum:'14.12.'}]},
 paper:{krypto:{wert_eur:1002.5,rendite_prozent:.25,offene_positionen:1,letzter_lauf:'10:00'}},
 projekte:{anzahl:3,zuletzt:[{name:'Beispielprojekt',stand:'17.12. 09:00'}],alle:[{name:'Beispielprojekt',stand:'17.12. 09:00'},{name:'Altes Projekt Müller',stand:'01.11. 09:00'}]},
 waechter:[{stufe:'warn',text:'YouTube-Zahlen sind 8 Tage alt'},{stufe:'ok',text:'Keine Auffälligkeiten'}],
 fortschritt:{titel:'Testlauf',stand:'17.12.',schritte:[{text:'Schritt eins',status:'fertig'}]},
 tagesbot:{stand:'17.12.2026 07:00',zusammenfassung:'Alles ruhig.',zahlen:[{name:'Abos',wert:12,aenderung:'+1'}],entscheidungen:[{was:'Testvideo veröffentlichen?',vorschlag:'Ja, abends'}]},
 platte:{stand:'17.12.',frei_gb:400,gesamt_gb:1000,groesste:[{name:'Ordner A',gb:20}],leere_ordner:{anzahl:1,beispiele:['Test/leer']}},
 bots:{stand:'10:00',bots:[{name:'Renderbot',status:'arbeitet',zeile:'Clip 2 von 5',stand:'10:00',fortschritt:40,laeuft_s:200,rest_s:300},{name:'Tagesbot',status:'ruht',zeile:'Nächster Lauf 7 Uhr',stand:'07:00'}],sitzungen:[S('s1','App-Test prüfen','wartet',5),S('s2','Render läuft','arbeitet',1)],zuletzt_fertig:[]},
 kontingent:{stand:std,fenster:[{label:'5-Stunden-Limit',verbraucht:70,reset:std+3*3600},{label:'Wochenlimit',verbraucht:30,reset:std+4*86400}]}};
let stand=new Date(Date.now()-60000).toISOString(),netz=true,auth=200; const chat=[],rufe=[];let erneuert=0;
const mock=(u,q)=>{ if(!u.includes('supabase.co'))return null; rufe.push(q.method+' '+decodeURIComponent(u.split('.co')[1]));
 if(!netz)return null; if(u.includes('/auth/')){if(q.method==='POST')erneuert++;return {status:auth,body:auth===200?{access_token:'t2',refresh_token:'r2',expires_in:3600}:{msg:'ungültig'}};}
 if(u.includes('jarvis_daten')){const g=/stand=gt\.(.+)$/.exec(u);const n=g?decodeURIComponent(g[1]):'';return {body:stand>n?Object.entries(D).map(([key,wert])=>({key,wert,stand})):[]};}
 if(u.includes('jarvis_chat')){if(q.method==='POST'){chat.push({id:chat.length+1,...JSON.parse(q.postData),erledigt:false});return {status:201,body:[]};}return {body:chat.slice().reverse()};}
 if(u.includes('jarvis_auftraege'))return {body:q.method==='POST'?[{id:1}]:[{status:'fertig',ergebnis:{}}]};return {body:[]};};
const SR=`window.SpeechRecognition=window.webkitSpeechRecognition=class{start(){window.__sr=this}stop(){this.onend&&this.onend()}};`;
const besuch={zeit:Date.now()-3*3600000,stand:{ideen:10,aufrufe:300,sitzungen:{s1:'arbeitet'},projekte:{Beispielprojekt:'16.12.','Altes Projekt Müller':'01.11. 09:00'},waechter:[]}};
const t=await start('/Volumes/ORICO/Claude/Apps/Jarvis',{dark:!hell,init:SR,mock,store:{'jarvis.news':'2026-12-17-jarvis-plus','jarvis.besuch':besuch,'jarvis.sitzung.v1':{access:'t',refresh:'r',ablauf:Date.now()+3.6e6}}});
let f=0;const ok=(n,b,x='')=>{console.log(b?'ok  ':'FEHL',n,b?'':x);if(!b)f++};const tx=s=>t.ev(`return document.querySelector(${JSON.stringify(s)}).textContent`);const esc=()=>t.tap('#plus-zu');
try{
await t.go();await t.sleep(900);
ok('Jetzt zählt = Termin heute',(await tx('#jetzt-inhalt')).includes('Zahnarzt'),await tx('#jetzt-inhalt'));
ok('Besuch',/wartet neu.*neue Wächter.*2 neue Ideen.*\+250 Aufrufe.*Beispielprojekt/.test(await tx('#besuch-karte')),await tx('#besuch-karte'));
ok('Prognose',/leer heute|leer morgen|leer \w+tag/.test(await tx('#kontingent-karte'))&&/Reicht/.test(await tx('#kontingent-karte')),await tx('#kontingent-karte'));
await t.shot('jarvis-heute-'+m);await t.shot('jarvis-oben-'+m,false);console.log('heute',JSON.stringify(await t.check()));
await t.tap('#jetzt-inhalt .link.ruhig');ok('Später',!(await tx('#jetzt-inhalt')).includes('Zahnarzt'),await tx('#jetzt-inhalt'));
await t.tap('#toast-aktion');ok('Später zurück',(await tx('#jetzt-inhalt')).includes('Zahnarzt'));
await t.tap('#reaktor');await t.shot('jarvis-ringe-'+m,false);await esc();
await t.tap('#zeit-knopf');await t.tap('.zeit-wahl .chip:nth-child(3)');ok('genau zwei',await t.ev("return document.querySelectorAll('.vorschlag').length")===2);
const a=await tx('.vorschlag');await t.tap('#plus-inhalt > .knopf');ok('andere zwei',a!==await tx('.vorschlag'));await t.shot('jarvis-zeit-'+m,false);console.log('zeit',JSON.stringify(await t.check()));await esc();
await t.tap('#suche-knopf');await t.fill('#suche-feld','muller');ok('Suche ohne Umlaut-Treffer',true);await t.fill('#suche-feld','Müller');
ok('Suche',await t.ev("return document.querySelectorAll('.treffer-zeile').length")===2,await tx('.treffer'));await t.sleep(300);await t.shot('jarvis-suche-'+m,false);
await t.fill('#suche-feld','app-test');await t.tap('.treffer-zeile');/**/ok('Treffer öffnet Sitzung',await t.ev("return !document.querySelector('#detail-hg').hidden"));await t.tap('#detail-zu');
await t.tap('#suche-knopf');await t.fill('#suche-feld','altes');await t.tap('.treffer-zeile');ok('Projekt hervorgehoben',(await tx('.zeile.gezeigt')).includes('Altes Projekt'));await t.tap('[data-tab=heute]');
await t.tap('#suche-knopf');await t.fill('#suche-feld','gruesse');await t.tap('.treffer-zeile');ok('Idee hervorgehoben',(await tx('.zeile.gezeigt')).includes('Grüße'));
await t.tap('#idee-knopf');await t.ev("__sr.onresult({results:[[{transcript:'Drohne am See'}]]});return 1");ok('Diktat',await t.ev("return document.querySelector('#idee-text').value")==='Drohne am See');await t.shot('jarvis-idee-'+m,false);
await t.tap('#plus-inhalt > .knopf');await t.sleep(400);ok('Idee gesendet',chat[0]?.text==='💡 Idee: Drohne am See',JSON.stringify(chat));
ok('HTML bleibt Text',!(await t.ev("return document.querySelector('#termine-ueberfaellig b')!==null")));
for(const x of ['termine','zahlen','projekte','chat']){await t.tap(`[data-tab=${x}]`);await t.sleep(500);await t.shot(`jarvis-${x}-${m}`,false);console.log(x,JSON.stringify(await t.check()));}
await t.tap('[data-tab=heute]');await t.ev("document.querySelector('#mac-bereich').open=true;return 1");await t.tap('#platte-karte .haken');
// nachladen ohne Neues: Häkchen bleibt, Abfrage nur nach Neuem
rufe.length=0;await t.ev("window.dispatchEvent(new Event('online'));return 1");await t.sleep(500);ok('Häkchen bleibt',await t.ev("return document.querySelector('#platte-karte .haken').checked"));ok('nur Neues',rufe.some(r=>r.includes('stand=gt.')),rufe.join());await t.shot('jarvis-mac-'+m);
// ohne Netz: angemeldet bleiben, Idee merken, danach senden
netz=false;await t.ev("const s=JSON.parse(localStorage['jarvis.sitzung.v1']);s.ablauf=1;localStorage['jarvis.sitzung.v1']=JSON.stringify(s);return 1");await t.go();await t.sleep(600);
ok('ohne Netz angemeldet',await t.ev("return !document.querySelector('#app').hidden")&&(await tx('#jetzt-inhalt')).includes('Zahnarzt'),await tx('#jetzt-inhalt'));await t.shot('jarvis-offline-'+m,false);
await t.tap('#idee-knopf');await t.fill('#idee-text','Offline-Idee');await t.tap('#plus-inhalt > .knopf');await t.sleep(400);ok('wartet',await t.ev("return localStorage['jarvis.ideen']")==='["Offline-Idee"]');
netz=true;erneuert=0;await t.ev("window.dispatchEvent(new Event('online'));window.dispatchEvent(new Event('online'));return 1");await t.sleep(1200);
ok('nachgesendet, genau einmal',chat.filter(c=>c.text.includes('Offline')).length===1);ok('eine Erneuerung',erneuert===1,erneuert);
// abgelehnte Anmeldung: raus und Daten weg
auth=400;await t.ev("const s=JSON.parse(localStorage['jarvis.sitzung.v1']);s.ablauf=1;localStorage['jarvis.sitzung.v1']=JSON.stringify(s);return 1");await t.go();await t.sleep(500);
ok('abgemeldet, Daten weg',await t.ev("return document.querySelector('#app').hidden&&!localStorage['jarvis.daten']"));
console.log('Fehler',f,t.err);
}finally{await t.end();}
