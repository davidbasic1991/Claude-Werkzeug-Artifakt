import json,sys
sys.path.insert(0,'.')
import pikto_vergleich_zahlen as Z
for pak in sys.argv[1:]:
    r=json.load(open(Z.OUT+'/bild-%s.json'%pak))
    bad=[x for x in r if x[1]<0]
    ok=[x for x in r if x[1]>=0]
    leer=[x for x in ok if x[3]==0]
    pct=sorted(((x[1]/(96*96)*100,x[1]/max(x[3],1)*100,x) for x in ok),key=lambda t:-t[1])
    print(pak,'n',len(r),'Fehler',len(bad),'beide leer',len(leer))
    for th in (0,0.1,0.5,1,2,5,10,20):
        print('  >%s%% der Tinte: %d'%(th,sum(1 for p in pct if p[1]>th)),' | >%s%% aller Pixel: %d'%(th,sum(1 for p in pct if p[0]>th)))
    for p in pct[:8]: print('   ',p[2][0],round(p[0],2),round(p[1],1),p[2][3])
    print('  Fehler',bad[:5])
