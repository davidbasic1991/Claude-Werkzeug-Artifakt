import sys,os,random,collections
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import pikto_lib as L
d=sys.argv[1];nd=int(sys.argv[2]);n=int(sys.argv[3])
fs=[]
for r,_,f in os.walk(d):
    fs+= [os.path.join(r,x) for x in f if x.endswith('.svg')]
random.seed(1);random.shuffle(fs);fs=fs[:n]
raw=out=0;err=collections.Counter();rs=collections.Counter()
for p in fs:
    s=open(p,encoding='utf-8',errors='replace').read()
    try:
        S=L.Saeuberer(nd,'t');i,vb,ra=S.saeubern(s)
    except Exception as e:
        err[str(e)[:60]]+=1;continue
    raw+=len(s);out+=len(i);rs[tuple(sorted(ra.items()))]+=1
    v=L.verbotenes(i)
    if v:print(p,v)
print(len(fs),raw,out,round(out/raw,2),dict(err));print(rs.most_common(4));print(dict(L.ZAEHLER))
