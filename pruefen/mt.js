const fs=require('fs');global.window={};
const src=fs.readFileSync('mengen.js','utf8').replace("'use strict';",'');(0,eval)(src);
for(const f of fs.readdirSync('.').filter(x=>x.startsWith('ideen-rezepte')))eval(fs.readFileSync(f,'utf8'));
const R=window.IDEEN_REZEPTE,kein={},bsp=[],auff=[];let n=0;
for(const g in R)for(const t in R[g])for(const l of R[g][t][0].split(';').map(s=>s.trim()).filter(Boolean)){n++;const a=zeileRechnen(l,1),b=zeileRechnen(l,2),c=zeileRechnen(l,.5);
 if((a.menge+' '+a.text).replace(/\s+/g,'')!==l.replace(/\s+/g,''))auff.push('GLEICH? '+l+' → '+JSON.stringify(a));
 if(!a.menge&&/\d/.test(l))kein[l]=1; if(/NaN|undefined|Infinity/.test(JSON.stringify([b,c])))auff.push('NaN '+l); if(n%211===0)bsp.push(l+' | ×2 '+b.menge+' · '+b.text+' | ×½ '+c.menge+' · '+c.text+' | '+zutatName(l));}
console.log(n,'auffällig',auff.length,auff.slice(0,8));console.log('Zahl, aber keine Menge:',Object.keys(kein).length,Object.keys(kein).slice(0,25));console.log(bsp.join('\n'));
for(const l of ['1 1/2 TL Salz','½ Bund Petersilie','2-3 Zwiebeln','1.500 g Mehl','200g Mehl','- 3 Eier (Größe M)','Salz','1 Ei','Für den Teig:','2. Teig ruhen lassen','0,5 l Milch','10er Pack Eier','1 Knoblauchzehe, gehackt','Saft von 1 Zitrone','ca. 250 ml Brühe','3,5 % Milch','1 Dose Tomaten (400 g)'])console.log(l,'→×3',JSON.stringify(zeileRechnen(l,3)),'|',zutatName(l));
console.log(zutatenSumme([['500 g Mehl',1],['0,6 kg Mehl',1],['2 EL Mehl',1],['1 Ei',2],['3 Eier',1],['Salz',1],['1 Zwiebel',1],['2 Zwiebeln, gehackt',.5],['Teig:',1],['1 Dose Tomaten (400 g)',1.5]].map(([zeile,faktor])=>({zeile,faktor,fuer:'X'}))).map(x=>x.text));
console.log(['Ei|200 g Reis','Ei|2 Eier','Reis|200 g Reis','Nudeln|500 g Bandnudeln','Zwiebeln|1 Zwiebel','500 g Mehl|250 g Mehl','Öl|2 EL Öl','Öl|1 EL Olivenöl'].map(x=>x+'='+passtZu(...x.split('|'))),['4 Portionen','6 bis 8 Portionen','1 Glas','vier','2','500 g Quark'].map(x=>portionenZahl(x)+'/'+portionenWort(x)));
