# Hilfe für exakte Ersetzungen: jede Stelle muss genau einmal vorkommen
import re
def ed(p,rs):
    t=open(p,encoding='utf8').read()
    for a,b in rs:
        n=t.count(a)
        if n!=1: raise SystemExit(f'{p}: {n}x gefunden: {a[:90]!r}')
        t=t.replace(a,b)
    open(p,'w',encoding='utf8').write(t)
def news(p,id_alt,id_neu,punkte):
    t=open(p,encoding='utf8').read(); assert t.count(id_alt)==1,(p,id_alt,t.count(id_alt)); t=t.replace(id_alt,id_neu)
    m=re.search(r"const NEWS = \[.*?\n(\s*)\];",t,re.S); assert m,p
    t=t[:m.start()]+"const NEWS = [\n"+''.join(f"{m.group(1)}  '{x}',\n" for x in punkte)+m.group(1)+"];"+t[m.end():]
    open(p,'w',encoding='utf8').write(t)
def sw(p,extra=()):
    t=open(p,encoding='utf8').read(); m=re.search(r"(const (?:VERSION|CACHE)\s*=\s*['\"][^'\"]*?v)(\d+)",t); assert m,p
    t=t[:m.start()]+m.group(1)+str(int(m.group(2))+1)+t[m.end():]
    for x in extra:
        if x not in t: t,n=re.subn(r"((['\"])(?:\./)?app\.js\2,)",lambda q:q.group(1)+f" {q.group(2)}{'./' if './app.js' in q.group(1) else ''}{x}{q.group(2)},",t,count=1); assert n,p
    open(p,'w',encoding='utf8').write(t); print(p.split('/')[-2],'v'+str(int(m.group(2))+1))
def css(p,s):
    open(p,'a',encoding='utf8').write('\n'+s.strip()+'\n')
