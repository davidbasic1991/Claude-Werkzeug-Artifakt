"""Selbsttest des Zahlenpruefers: beschaedigt Eintraege absichtlich (Zahl veraendert, Ziffern verklebt, Bogen-Flag verschluckt) und zaehlt, wie viele erkannt werden. Nichts wird geschrieben."""
import sys, os, re, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_vergleich_zahlen as Z
random.seed(7)
tot = {}
for pak in ['mulberry', 'openmoji', 'fluent', 'twemoji']:
    karte = Z.rohkarte(pak)
    mat = Z.lade_material(pak)
    verz = None
    arten = {'ziffer': [0, 0], 'kleben': [0, 0], 'flag': [0, 0], 'klein': [0, 0]}
    for e, _ in random.sample(mat, 400):
        raw = open(karte[e['id']], encoding='utf-8').read()
        ds = list(re.finditer(r' d="([^"]*)"', e['s']))
        if not ds:
            continue
        m = random.choice(ds)
        d = m.group(1)
        nums = list(re.finditer(r'\d', d))
        if not nums:
            continue
        for art in arten:
            d2 = d
            if art == 'ziffer':
                x = random.choice(nums)
                d2 = d[:x.start()] + str((int(x.group()) + 3) % 10) + d[x.end():]
            elif art == 'kleben':
                sp = [x for x in re.finditer(r'(?<=\d) (?=\d)', d)]
                if not sp: continue
                x = random.choice(sp)
                d2 = d[:x.start()] + d[x.end():]
            elif art == 'flag':
                sp = [x for x in re.finditer(r'a[^a-zA-Z]*', d)]
                if not sp: continue
                x = random.choice(sp)
                seg = x.group()
                d3 = re.sub(r'^(a\d*\.?\d*[ ,]\d*\.?\d*[ ,]-?\d*\.?\d*[ ,])[01] ?[01]', r'\1', seg)
                if d3 == seg: continue
                d2 = d[:x.start()] + d3 + d[x.end():]
            elif art == 'klein':
                # Zahl um eine Rundungsstufe + 0.6 Einheit verschieben: letzte Zifferngruppe
                x = random.choice(nums)
                d2 = d[:x.start()] + str((int(x.group()) + 1) % 10) + d[x.end():]
            if d2 == d: continue
            s2 = e['s'][:m.start(1)] + d2 + e['s'][m.end(1):]
            pr = []
            Z.vergleiche_elemente(raw, s2, '', Z.ND[pak], pr)
            arten[art][0] += 1
            arten[art][1] += 1 if pr else 0
    print(pak, {k: '%d von %d erkannt' % (v[1], v[0]) for k, v in arten.items()})
