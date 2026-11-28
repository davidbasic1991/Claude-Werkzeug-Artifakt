"""Punkt 4: Groesse von Mulberry bei feineren Rundungsstufen (nur Messung, schreibt nichts nach material/)."""
import sys, os, re, json, inspect
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_lib as L
import pikto_saeubern as S1
src = inspect.getsource(L.runden_pfad)
cur = {}
import glob
P = S1.P
tot_cur = sum(len(e['s']) for f in sorted(glob.glob(P + '/material/mulberry-0?.json')) for e in json.load(open(f))['eintraege'])
print('aktuell s-Zeichen', tot_cur)
for name, step, nd in [('ganze Einheiten (1)', 1, 0), ('0,5', 2, 1), ('0,25', 4, 2), ('0,1', 10, 1)]:
    ns = {}
    code = src.replace('S = 10 ** nd', 'S = %d' % step).replace('def runden_pfad', 'def rp')
    exec(code, L.__dict__, ns)
    L.runden_pfad = ns['rp']
    # Saeuberer.attribute nutzt self.nd fuer fmt; fuer 0,5 / 0,25 werden 1 bzw. 2 Dezimalen gebraucht -> nd setzen
    out, fehler = S1.mulberry(nd)
    for e in out:
        S1.eintrag_endgueltig(e)
    t = sum(len(e['s']) for e in out)
    print(name, 'nd', nd, 's-Zeichen', t, 'Faktor gegen aktuell %.3f' % (t / tot_cur))
