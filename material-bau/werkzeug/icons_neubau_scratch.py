#!/usr/bin/env python3
# Baut alle Icon-Pakete mit dem korrigierten icons_bauen.py in einen Arbeitsordner (SCRATCH), ohne material/ anzufassen.
# Aufruf: python3 -I icons_neubau_scratch.py <scratch-ordner>   (Ordner muss leer/neu sein)
import sys, os, importlib.util, json
scratch = sys.argv[1]
os.makedirs(scratch + '/material/lizenzen', exist_ok=True)
os.makedirs(scratch + '/material-bau/verzeichnis', exist_ok=True)
os.makedirs(scratch + '/material-bau/roh', exist_ok=True)
sp = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung/material-bau/werkzeug/icons_bauen.py'
spec = importlib.util.spec_from_file_location('icons_bauen', sp)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
ORIG = m.P
m.P = scratch
m.ROH = ORIG + '/material-bau/roh'     # Rohdaten nur lesen
m.OUT = scratch + '/material'
m.VERZ = scratch + '/material-bau/verzeichnis/icons.json'
for f in (m.lucide, m.healthicons, m.tabler, m.phosphor, m.bootstrap, m.heroicons, m.material, m.fontawesome):
    print('baue', f.__name__, flush=True)
    f()
with open(m.VERZ, 'w', encoding='utf-8') as fh:
    fh.write(json.dumps(m.VERZEICHNIS, ensure_ascii=False, indent=1))
print('fertig', sum(v['anzahl'] for v in m.VERZEICHNIS))
