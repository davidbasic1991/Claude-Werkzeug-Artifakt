import sys,os,re,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import pikto_lib as L
def absol(d):
    segs=L.pfad_segmente(d);x=y=sx=sy=0.0;pts=[]
    for c,v in segs:
        lc=c.lower();rel=(c==lc) and not(not pts and lc=='m')
        bx,by=(x,y) if rel else (0,0)
        if lc=='z': x,y=sx,sy;pts.append(('z',x,y));continue
        if lc=='h': x=bx+v[0]
        elif lc=='v': y=by+v[0]
        elif lc=='a': x=bx+v[5];y=by+v[6]
        else: x=bx+v[-2];y=by+v[-1]
        if lc=='m':sx,sy=x,y
        pts.append((lc,x,y))
    return pts
random.seed(3)
for d in sys.argv[2:]:
    pass
dirp=sys.argv[1]
fs=[os.path.join(dirp,f) for f in os.listdir(dirp) if f.endswith('.svg')]
random.shuffle(fs);bad=0;tot=0;mx=0
for f in fs[:150]:
    for d in re.findall(r'\sd="([^"]+)"',open(f,encoding='utf-8').read()):
        for nd in (1,2):
            try:o=L.runden_pfad(d,nd)
            except Exception as e:print('ERR',e,d[:80]);bad+=1;continue
            A=absol(d);B=absol(o)
            if len(A)!=len(B):print('LEN',len(A),len(B),d[:60],o[:60]);bad+=1;continue
            for a,b in zip(A,B):
                e=max(abs(a[1]-b[1]),abs(a[2]-b[2]));mx=max(mx,e/ (10**-nd))
                if e>0.5*10**-nd+1e-6:bad+=1;print('DIFF',nd,a,b);break
            tot+=1
print('paths',tot,'bad',bad,'max err in Rastereinheiten',round(mx,3))
