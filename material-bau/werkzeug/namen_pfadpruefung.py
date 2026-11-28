# Prüft, ob die Pfaddaten (d="…") in s noch gültig lesbar sind (Bogenkommandos mit Flags). Nur Lesen. Aufruf: python3 -I namen_pfadpruefung.py datei1 datei2 …
import json,re,sys,glob
M='/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung/material/'
num=r'[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?'
def bad_path(d):
    # tokenise with flag-aware arcs; return True if parse error
    i=0;n=len(d);cmd=None
    def ws():
        nonlocal i
        while i<n and d[i] in ' ,\t\r\n': i+=1
    def number():
        nonlocal i
        m=re.compile(num).match(d,i)
        if not m: return False
        i=m.end(); return True
    def flag():
        nonlocal i
        if i<n and d[i] in '01': i+=1; return True
        return False
    cnt={'m':2,'l':2,'h':1,'v':1,'c':6,'s':4,'q':4,'t':2,'a':7,'z':0}
    while True:
        ws()
        if i>=n: return False
        if d[i].isalpha():
            cmd=d[i].lower(); i+=1
            if cmd=='z': continue
        elif cmd is None: return True
        if cmd=='z': return True
        k=cnt.get(cmd)
        if k is None: return True
        ws()
        # at least one set
        while True:
            ws()
            if i>=n or d[i].isalpha(): break
            if cmd=='a':
                for j in range(7):
                    ws()
                    ok = flag() if j in(3,4) else number()
                    if not ok: return True
            else:
                for j in range(k):
                    ws()
                    if not number(): return True
        
def check(f):
    tot=0;bad=[]
    d=json.load(open(M+f+'.json'))
    for e in d['eintraege']:
        tot+=1
        for m in re.finditer(r'\sd="([^"]*)"',e['s']):
            if bad_path(m.group(1)): bad.append(e['id']);break
    return tot,bad
if __name__=='__main__':
    for f in sys.argv[1:]:
        t,b=check(f);print(f,t,len(b),b[:15])
