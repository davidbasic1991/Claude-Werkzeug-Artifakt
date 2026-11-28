import sys,os,re,collections
d=sys.argv[1]
tags=collections.Counter();attrs=collections.Counter();flags=collections.Counter();n=0;tot=0
fs=[]
for r,_,f in os.walk(d):
    for x in f:
        if x.endswith('.svg'): fs.append(os.path.join(r,x))
for p in fs:
    s=open(p,encoding='utf-8',errors='replace').read();n+=1;tot+=len(s)
    for t in set(re.findall(r'<([a-zA-Z][\w:-]*)',s)):tags[t]+=1
    for a in set(re.findall(r'\s([a-zA-Z][\w:-]*)=',s)):attrs[a]+=1
    for k,pat in [('doctype','<!DOCTYPE'),('entity','<!ENTITY'),('style','<style'),('class','class='),('id','\sid='),('script','<script'),('on','\son\w+='),('href_http','href="http'),('urlhttp','url\(http'),('import','@import'),('image','<image'),('use','<use'),('filter','<filter'),('mask','<mask'),('text','<text')]:
        if re.search(pat,s):flags[k]+=1
print(n,tot);print(dict(tags));print(dict(attrs));print(dict(flags))
