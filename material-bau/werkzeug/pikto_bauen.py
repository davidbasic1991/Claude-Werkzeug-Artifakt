"""Stufe 2: Zwischendateien in Teil-Dateien (<= 3 MB), Suchdateien, Lizenzdateien und Teilstueck des Verzeichnisses schreiben.
Aufruf: python3 -I pikto_bauen.py <paket> [<paket> ...]   (Pakete: mulberry openmoji fluent twemoji noto)
Liest nur Daten."""
import sys, os, json, collections, re, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_saeubern as S1

P = S1.P
R = S1.R
M = P + '/material'
GRENZE = 2900000   # Bytes je Teil (Regel: hoechstens 3 MB)
HEUTE = '2026-11-28'

# Gruppenreihenfolge fuer Emoji (emojibase messages.json)
GRUPPEN = ['Smileys & Emotionen', 'Menschen & Körper', 'Komponenten', 'Tiere & Natur', 'Essen & Trinken', 'Reisen & Orte',
           'Aktivitäten', 'Gegenstände', 'Symbole', 'Flaggen', 'OpenMoji-Extras', 'Unicode-Zusatz', 'Sonstiges']

KONF = {
    'mulberry': dict(name='Mulberry Symbols', reiter='piktogramme', sprache='en', lizenz='CC BY-SA 4.0',
                     lizenzDatei='material/lizenzen/mulberry.txt', quelle='https://mulberrysymbols.org', urheber='Steve Lee',
                     nennung='Symbol: Mulberry Symbols von Steve Lee, CC BY-SA 4.0, mulberrysymbols.org', skin=True),
    'openmoji': dict(name='OpenMoji', reiter='emojis', sprache='de', lizenz='CC BY-SA 4.0',
                     lizenzDatei='material/lizenzen/openmoji.txt', quelle='https://openmoji.org',
                     urheber='HfG Schwäbisch Gmünd und OpenMoji-Mitwirkende', nennung='Emoji: OpenMoji (openmoji.org), CC BY-SA 4.0', skin=True),
    'fluent': dict(name='Fluent Emoji (Flat)', reiter='emojis', sprache='de', lizenz='MIT',
                   lizenzDatei='material/lizenzen/fluent.txt', quelle='https://github.com/microsoft/fluentui-emoji',
                   urheber='Microsoft Corporation', nennung=None, skin=False),
    'twemoji': dict(name='Twemoji', reiter='emojis', sprache='de', lizenz='CC BY 4.0',
                    lizenzDatei='material/lizenzen/twemoji.txt', quelle='https://github.com/jdecked/twemoji',
                    urheber='Twitter, Inc. und Mitwirkende (jdecked/twemoji)',
                    nennung='Emoji: Twemoji (Twitter, Inc. und Mitwirkende), CC BY 4.0', skin=False),
    'noto': dict(name='Noto Emoji', reiter='emojis', sprache='de', lizenz='Apache-2.0',
                 lizenzDatei='material/lizenzen/noto.txt', quelle='https://github.com/googlefonts/noto-emoji',
                 urheber='Google LLC', nennung=None, skin=False),
}


def bytes_json(o):
    return len(json.dumps(o, ensure_ascii=False, separators=(',', ':')).encode('utf-8'))


def reihenfolge(pak, ents):
    if pak == 'mulberry':
        return sorted(ents, key=lambda e: (e['k'], e['n'].lower()))
    daten = S1.emojibase()
    gi = {g: i for i, g in enumerate(GRUPPEN)}

    def schl(e):
        d = daten.get(e['id'])
        return (gi.get(e['k'], 99), d['order'] if d else 99999, e['id'])
    return sorted(ents, key=schl)


def teilen(pak, ents):
    """Nach Kategorie in Teile <= GRENZE schneiden; gleiche Kategorie bleibt zusammen, wenn moeglich."""
    gruppen = collections.OrderedDict()
    for e in ents:
        gruppen.setdefault(e['k'], []).append(e)
    teile = []
    akt = []
    akt_b = 200
    for k, lst in gruppen.items():
        b = sum(bytes_json(x) + 1 for x in lst)
        if akt_b + b <= GRENZE:
            akt += lst
            akt_b += b
            continue
        if b <= GRENZE:
            if akt:
                teile.append(akt)
            akt, akt_b = list(lst), 200 + b
            continue
        # Kategorie allein zu gross: durchschneiden
        for x in lst:
            xb = bytes_json(x) + 1
            if akt_b + xb > GRENZE:
                teile.append(akt)
                akt, akt_b = [], 200
            akt.append(x)
            akt_b += xb
    if akt:
        teile.append(akt)
    return teile


def bauen(pak, mit_ton=None):
    k = KONF[pak]
    z = json.load(open(R + '/%s/zwischen.json' % pak, encoding='utf-8'))
    ents = z['eintraege']
    if mit_ton is None:
        mit_ton = k['skin']
    roh_n = len(ents)
    if not mit_ton:
        ents = [e for e in ents if not e.get('ton')]
    ents = reihenfolge(pak, ents)
    # Standard-viewBox = haeufigste
    vbs = collections.Counter(e['vb'] for e in ents)
    vb0 = vbs.most_common(1)[0][0]
    for e in ents:
        if e['vb'] == vb0:
            e.pop('vb')
        for x in ('ton', 'de'):
            e.pop(x, None)
        # Schluesselreihenfolge: id n w k s [vb]
    ents = [{kk: e[kk] for kk in ('id', 'n', 'w', 'k', 's', 'vb') if kk in e} for e in ents]
    teile = teilen(pak, ents)
    os.makedirs(M, exist_ok=True)
    for f in os.listdir(M):
        if re.fullmatch(r'%s(-\d\d)?\.json|%s\.index\.json' % (pak, pak), f):
            os.remove(os.path.join(M, f))
    dateien = []
    index = []
    for ti, teil in enumerate(teile):
        ks = list(collections.OrderedDict.fromkeys(e['k'] for e in teil))
        kt = ks[0] if len(ks) == 1 else ' / '.join(ks[:3]) + (' / …' if len(ks) > 3 else '')
        name = '%s-%02d.json' % (pak, ti + 1)
        doc = {'v': 1, 'paket': pak, 'k': kt, 'eintraege': teil}
        txt = json.dumps(doc, ensure_ascii=False, separators=(',', ':'))
        open(M + '/' + name, 'w', encoding='utf-8').write(txt)
        dateien.append({'datei': 'material/' + name, 'anzahl': len(teil)})
        for e in teil:
            index.append([e['id'], e['n'], e['w'], e['k'], ti])
    idx = {'v': 1, 'paket': pak, 'teilNummer': 'Position in teile, 0-basiert', 'teile': [d['datei'] for d in dateien], 'eintraege': index}
    open(M + '/%s.index.json' % pak, 'w', encoding='utf-8').write(json.dumps(idx, ensure_ascii=False, separators=(',', ':')))
    anz_ton = sum(1 for e in z['eintraege'] if e.get('ton'))
    return dict(k=k, vb=vb0, teile=dateien, anzahl=len(ents), roh=roh_n, ton_roh=anz_ton, mit_ton=mit_ton, fassung=z.get('fassung'))


FASSUNGEN = dict(
    mulberry='Mulberry Symbols 3.6.1 (package.json im Repo mulberrysymbols/mulberry-symbols, Zweig master, geladen 28.11.2026)',
    openmoji='openmoji 17.0.0 (npm), Texte aus emojibase-data 18.0.0 (npm)',
    fluent='fluentui-emoji, Zweig main, Stil Flat (geladen 28.11.2026), Texte aus emojibase-data 18.0.0',
    twemoji='jdecked/twemoji, Zweig main (geladen 28.11.2026), Texte aus emojibase-data 18.0.0',
    noto='googlefonts/noto-emoji, Zweig main, Ordner 2D/svg (geladen 28.11.2026)')
BELEGE = dict(
    mulberry='LICENSE.txt im Repo (Zeile 6: creativecommons.org/licenses/by-sa/4.0/) und Abschnitt «Licence» auf mulberrysymbols.org: «published under the Creative Commons BY-SA 4.0 licence»',
    openmoji='LICENSE.txt und package.json («license»: «CC-BY-SA-4.0») im npm-Paket openmoji@17.0.0',
    fluent='LICENSE im Repo microsoft/fluentui-emoji («MIT License, Copyright (c) Microsoft Corporation»)',
    twemoji='LICENSE-GRAPHICS im Repo jdecked/twemoji («Attribution 4.0 International») und Abschnitt «Attribution Requirements» in README.md; Code steht unter MIT (LICENSE)',
    noto='noto-emoji README.md, Abschnitt License: «Tools and most image resources are under the Apache license, version 2.0»; 2D/svg/LICENSE: Apache License 2.0')


def verz_eintrag(pak, r):
    k = r['k']
    return {'id': pak, 'name': k['name'], 'reiter': k['reiter'], 'art': 'farbe', 'anzahl': r['anzahl'], 'vb': r['vb'], 'wurzel': '',
            'teile': r['teile'], 'index': 'material/%s.index.json' % pak, 'sprache': k['sprache'], 'lizenz': k['lizenz'],
            'lizenzDatei': k['lizenzDatei'], 'quelle': k['quelle'], 'urheber': k['urheber'], 'fassung': FASSUNGEN[pak],
            'nennung': k['nennung'], 'geprueft': HEUTE, 'beleg': BELEGE[pak]}


if __name__ == '__main__':
    pakete = sys.argv[1:]
    ergebnis = {}
    for pak in pakete:
        mt = None
        if pak.endswith('+ton'):
            pak = pak[:-4]
            mt = True
        r = bauen(pak, mt)
        ergebnis[pak] = r
        print(pak, 'Eintraege', r['anzahl'], 'von', r['roh'], 'Hautton-Eintraege im Roh', r['ton_roh'], 'mit Hautton', r['mit_ton'], 'Teile', [(d['datei'], d['anzahl']) for d in r['teile']])
    # Verzeichnis-Teilstueck aus allen vorhandenen Paketen neu schreiben
    vz = []
    stand = json.load(open(R + '/lizenzpruefung/stand.json')) if os.path.exists(R + '/lizenzpruefung/stand.json') else {}
    stand.update({p: {'k': None, 'r': {kk: vv for kk, vv in r.items() if kk != 'k'}} for p, r in ergebnis.items()})
    json.dump(stand, open(R + '/lizenzpruefung/stand.json', 'w'))
    for pak in ['mulberry', 'openmoji', 'fluent', 'twemoji', 'noto']:
        if pak in stand:
            r = dict(stand[pak]['r'])
            r['k'] = KONF[pak]
            vz.append(verz_eintrag(pak, r))
    os.makedirs(P + '/material-bau/verzeichnis', exist_ok=True)
    json.dump(vz, open(P + '/material-bau/verzeichnis/piktogramme.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
