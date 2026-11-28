#!/usr/bin/env python3
"""Zerlegt original/index.html verlustfrei nach src/ (Reihenfolge in src/REIHENFOLGE.json).
bauen.py setzt src/ wieder zu neu/index.html zusammen. Ohne Aenderung ist das Ergebnis bytegleich."""
import sys,re,os,json,pathlib
W=pathlib.Path(__file__).resolve().parent
t=(W/"original/index.html").read_text(encoding="utf-8")
src=W/"src"
for d in ("css","js","rest"): (src/d).mkdir(parents=True,exist_ok=True)
L=t.split("\n")  # verlustfrei: "\n".join(L)==t
def z(pat,start=0):
    for i in range(start,len(L)):
        if re.match(pat,L[i]): return i
    raise SystemExit("nicht gefunden: "+pat)
s_style=z(r'^<style>$'); e_style=z(r'^</style>',s_style)
b=z(r'^<body'); s_fn=z(r'^<script type="application/json" id="lw-daten-funktionen"')
s_js=z(r'^<script>$',s_fn); e_js=z(r'^</script>',s_js)
folge=[]
def schreib(rel,zeilen):
    (src/rel).write_text("\n".join(zeilen),encoding="utf-8"); folge.append(rel)
schreib("rest/00-kopf.html",L[:s_style+1])
cur=None; buf=[]
def css_flush():
    if cur is not None: schreib("css/"+cur,buf)
for l in L[s_style+1:e_style]:
    m=re.match(r'^/\* == ([\w.\-]+\.css) == \*/$',l)
    if m: css_flush(); cur=m.group(1); buf=[l]
    else:
        if cur is None: cur="_anfang.css"; buf=[]
        buf.append(l)
css_flush()
schreib("rest/10-nach-css.html",L[e_style:b])
schreib("rest/20-geruest.html",L[b:s_fn])
schreib("rest/30-daten.html",L[s_fn:s_js+1])
cur=None; buf=[]; namen=set()
def js_flush():
    if cur is not None: schreib("js/"+cur,buf)
for l in L[s_js+1:e_js]:
    m=re.match(r'^/\*\*? ?(?:== )?(\d\d[a-z]?-[\w\-]+?)(?:\.js)?[: ]',l)
    if m:
        js_flush(); cur=m.group(1)+".js"
        while cur in namen: cur=cur.replace(".js","_2.js")
        namen.add(cur); buf=[l]
    else:
        if cur is None: cur="_anfang.js"; namen.add(cur); buf=[]
        buf.append(l)
js_flush()
schreib("rest/90-ende.html",L[e_js:])
(src/"REIHENFOLGE.json").write_text(json.dumps(folge,indent=1,ensure_ascii=False),encoding="utf-8")
print(len(folge),"Teile")
