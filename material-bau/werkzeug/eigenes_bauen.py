#!/usr/bin/env python3
"""Baut die Pakete eigene-fotos, eigene-illustrationen, eigene-icons (+ eigene-logo)
aus /Users/davidbasic/Desktop/BFS/lernende-app/inhalte (nur lesen).

Aufruf: python3 -I eigenes_bauen.py
Schreibt nur unter P/material/ (eigene/, eigene-*.json, lizenzen/eigenes.txt),
P/material-bau/verzeichnis/eigenes.json und P/material-bau/werkzeug/eigenes_inventar.json.
"""
import base64
import collections
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

QUELLE = '/Users/davidbasic/Desktop/BFS/lernende-app/inhalte'
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
MAT = P + '/material'
OUT_BILD = MAT + '/eigene'
OUT_LIZ = MAT + '/lizenzen'
VERZ = P + '/material-bau/verzeichnis/eigenes.json'
INV = P + '/material-bau/werkzeug/eigenes_inventar.json'
HEUTE = '2026-11-28'
TEIL_MAX = 3 * 1000 * 1000      # Byte je Teildatei (Grenze 3 MB)
TEIL_ZIEL = 2400 * 1000         # Zielgrösse beim Schneiden


def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()


def sips_masse(p):
    o = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', p],
                       capture_output=True, text=True, check=True).stdout
    b = int(re.search(r'pixelWidth: (\d+)', o).group(1))
    h = int(re.search(r'pixelHeight: (\d+)', o).group(1))
    return b, h


TMP = tempfile.mkdtemp(prefix='eigenes_')


def vorschau(p):
    out = os.path.join(TMP, hashlib.md5(p.encode()).hexdigest() + '.jpg')
    subprocess.run(['sips', '-Z', '240', '-s', 'format', 'jpeg', '-s', 'formatOptions', '60',
                    p, '--out', out], capture_output=True, check=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(open(out, 'rb').read()).decode('ascii')


def schreibe_json(pfad, obj):
    os.makedirs(os.path.dirname(pfad), exist_ok=True)
    with open(pfad, 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))


# ---------------------------------------------------------------- Namen
UMLAUT = {
    'baumstaemmen': 'Baumstämmen', 'bruecke': 'Brücke', 'buero': 'Büro', 'cafe': 'Café',
    'fuenf': 'fünf', 'gespraech': 'Gespräch', 'haende': 'Hände', 'hoehle': 'Höhle',
    'maedchen': 'Mädchen', 'schluessel': 'Schlüssel', 'stuehle': 'Stühle', 'stuehlen': 'Stühlen',
    'tuer': 'Tür', 'tueren': 'Türen', 'ueber': 'über', 'voegel': 'Vögel',
    'vorhaengeschloss': 'Vorhängeschloss', 'tv': 'TV',
}
NOMEN = set('''aktenschrank ausrufezeichen baby balken baum baumstaemmen bibliothek bilderrahmen blatt blitz
blumen blumenwiese brief bruecke buch buero cafe collage draht fahne figuren fluss fotos fragezeichen frau
frauen gespraech gewitter grossmutter haende hand haus herz hocker hoehle kind kinder kindergarten
kleiderstange koffer kompass kreis lagerfeuer landschaft maedchen mann mund muskeln notizbuch ohr olivenzweig
ordner park person personen pfeil pflanze pinnwand radio regenbogen rettungsring richterhammer ringe
rollstuhlfahrer schild schleife schloss schluessel schule skelett smartphone wegen sneaker spielplatz spielzeugregal
sprechblase steinen stuehle stuehlen tablet tasse taube tisch treppe trittsteinen tuer tueren tv uhr veranda
voegel vorhaengeschloss waage wald wasser wohnzimmer zeitung zettel zielscheibe'''.split())
VERBINDER = set('am an auf bei beim im in mit neben und vor ueber zu'.split())


def slug_name(slug):
    teile = slug.split('-')
    out = []
    for i, w in enumerate(teile):
        t = UMLAUT.get(w, w)
        if w in NOMEN and w != 'tv':
            t = t[0].upper() + t[1:]
        if i == 0:
            t = t[0].upper() + t[1:]
        out.append(t)
    s = ' '.join(out)
    # Komma vor «und» bei Aufzählungen ist unnötig; so lassen
    return s


def kurz_alt(alt, n=70):
    s = re.split(r'(?<=[.!?])\s', alt.strip())[0].rstrip('.')
    if len(s) <= n:
        return s
    c = s[:n].rsplit(' ', 1)[0]
    return c.rstrip(',;:') + '…'


FOLD = [('ä', 'ae'), ('ö', 'oe'), ('ü', 'ue'), ('é', 'e'), ('è', 'e'), ('ß', 'ss')]
STOP = set('''ein eine einem einen einer eines der die das den dem des und oder mit auf an im in am zu zum zur von vor
bei neben unter über ueber ist sind wird werden als für fuer zwischen durch aus nach um sich ihr ihre ihren ihm
daneben darunter darin darauf dabei dazu wie nicht nur noch auch so es er sie wir'''.split())


def woerter(*texte):
    seen = []
    for t in texte:
        t = t.lower()
        for w in re.findall(r"[a-zäöüéèß0-9.]+", t):
            w = w.strip('.')
            if len(w) < 2 or w in STOP:
                continue
            for a in (w, ):
                if a not in seen:
                    seen.append(a)
            f = w
            for x, y in FOLD:
                f = f.replace(x, y)
            if f != w and f not in seen:
                seen.append(f)
    return ' '.join(seen)


# ---------------------------------------------------------------- Inventar
BILDENDUNGEN = ('.jpg', '.jpeg', '.png', '.webp')
ORDNER = ['bilder', 'bilder-gemini', 'grafiken', 'lernweg-2.05', 'denkraum-material/Lernweg vG 2.06 Vorschlag/bilder']


def inventar():
    inv = []
    for sub in ORDNER:
        for dp, dn, fn in os.walk(os.path.join(QUELLE, sub)):
            dn.sort()
            for f in sorted(fn):
                if f.lower().endswith(BILDENDUNGEN):
                    p = os.path.join(dp, f)
                    inv.append({'pfad': os.path.relpath(p, QUELLE), 'sha': sha(p),
                                'bytes': os.path.getsize(p)})
    return inv


def prio(pfad):
    t = pfad.split('/')
    if t[0] == 'bilder' and len(t) == 2:
        return 0
    if t[0] == 'bilder-gemini' and len(t) == 2:
        return 1
    if t[0] == 'lernweg-2.05':
        return 2
    if t[0] == 'denkraum-material':
        return 2
    if t[0] == 'bilder' and t[1] == 'muster':
        return 3
    if t[0] == 'bilder' and t[1] == 'verworfen':
        return 4
    if t[0] == 'bilder-gemini' and 'verworfen' in t:
        return 5
    if t[0] == 'bilder-gemini' and t[1] == 'gemini-benannt':
        return 6
    return 7


def id_aus(pfad):
    t = pfad.split('/')
    stamm = re.sub(r'\.[a-z0-9]+$', '', t[-1])
    stamm = stamm.replace('__', '-').replace('_', '-').replace('.', '-')
    stamm = re.sub(r'[^a-z0-9-]+', '-', stamm.lower()).strip('-')
    if t[0] == 'lernweg-2.05':
        return 'lernweg-' + t[1] + '-' + stamm
    if t[0] == 'denkraum-material' and t[1] == 'Lernweg vG 2.06 Vorschlag':
        return 'lernweg-206-' + stamm
    if t[0] == 'bilder' and len(t) > 2:
        return t[1] + '-' + stamm
    if t[0] == 'bilder-gemini' and 'verworfen' in t:
        return 'eingang-verworfen-' + stamm
    return stamm


LERNWEG = {
    'vorschau/bilder/bruecke.jpg': ('Brücke: Grossmutter, Mutter und Kind', 'Drei Personen verschiedenen Alters gehen gemeinsam über eine kleine Brücke durch eine Parklandschaft.'),
    'vorschau/bilder/formular-1.jpg': ('Meldeformular, Seite 1', 'Seite 1 eines Meldeformulars zu einer eventuellen Kindeswohlgefährdung mit Feldern für Institution, Kind und Familie.'),
    'vorschau/bilder/formular-2.jpg': ('Meldeformular, Seite 2', 'Seite 2 des Meldeformulars mit Fragen zur Gefährdung und Ankreuzfeldern.'),
    'vorschau/bilder/formular-3.jpg': ('Meldeformular, Seite 3', 'Seite 3 des Meldeformulars, überwiegend leer, mit wenigen Zeilen und Feldern.'),
    'vorschau/bilder/garderobe.jpg': ('Garderobe: Frau tröstet Jungen', 'Eine Frau kniet in einer Kindergarten-Garderobe vor einem Jungen und legt ihm die Hand auf die Schulter, eine zweite Frau steht daneben.'),
    'vorschau/bilder/gespraech.jpg': ('Gespräch: zwei Frauen auf Stühlen', 'Zwei Frauen sitzen sich in einem Zimmer gegenüber, eine weint und wird von der anderen mit einem Taschentuch getröstet.'),
    'vorschau/bilder/lerncheck.jpg': ('Lerncheck: Gehirn auf Sockel', 'Ein Gehirn steht auf einem runden Sockel, verbunden mit Lupe und Sanduhr.'),
    'vorschau/bilder/meldung.jpg': ('Meldung: Brief im Briefkasten', 'Eine Hand steckt einen Brief mit Warnzeichen in einen roten Briefkasten.'),
    'vorschau/bilder/person.jpg': ('Person auf Sockel mit Symbolen', 'Eine kleine Figur steht auf einem runden Sockel, verbunden mit Lupe, Waage, Kompass und zwei Karten.'),
    'vorschau/bilder/schirm.jpg': ('Titelblatt Arbeitsdossier LS 2.05', 'Hochformat: Person hält einen grossen Schirm über ein Haus; unten das Titelfeld «Menschenrechte, Kinder- und Erwachsenenschutz».'),
    'vorschau/bilder/titel.jpg': ('Titelbild: Fachperson auf Sockel', 'Eine Fachperson mit Namensschild steht auf einem runden Sockel, verbunden mit Waage, Schild, Herz und Schirm.'),
    'vorschau/bilder/video1.jpg': ('Videostandbild: Kinderschutz navigieren', 'Standbild eines Erklärvideos mit dem Titel «Kinderschutz navigieren» und einer Waage mit Symbolen.'),
    'vorschau/bilder/video2.jpg': ('Videostandbild: Wer schützt ein Kind', 'Standbild eines Erklärvideos mit der Frage «Wer schützt ein Kind, wenn Eltern es nicht können?».'),
    'vorschau/bilder/video3.jpg': ('Videostandbild: Kompass für Betreuende', 'Standbild eines Erklärvideos mit dem Titel «Kompass für Betreuende» und einem Kompass mit Symbolen.'),
    'pilot/bilder/t1-f01-1.jpg': ('Folie 1 Teil 1: Fachperson auf Sockel', 'Fachperson mit Namensschild steht auf einem runden Sockel, verbunden mit Waage, Schild, Herz und Schirm.'),
    'pilot/bilder/t1-f24-1.jpg': ('Folie 24 Teil 1: Gehirn auf Sockel', 'Ein Gehirn steht auf einem runden Sockel, verbunden mit Lupe und Sanduhr.'),
    'pilot/bilder/t2-f01-1.jpg': ('Folie 1 Teil 2: Person auf Sockel', 'Eine kleine Figur steht auf einem runden Sockel, verbunden mit Lupe, Waage und Kompass.'),
    'pilot/bilder/t2-f06-1.jpg': ('Folie 6 Teil 2, Bild 1: Garderobe', 'Eine Frau kniet in einer Garderobe vor einem Jungen und tröstet ihn.'),
    'pilot/bilder/t2-f06-2.jpg': ('Folie 6 Teil 2, Bild 2: Gespräch', 'Zwei Frauen sitzen sich gegenüber, eine weint und wird getröstet.'),
    'pilot/bilder/t2-f21-1.jpg': ('Folie 21 Teil 2: Gehirn auf Sockel', 'Ein Gehirn steht auf einem runden Sockel, verbunden mit Lupe und Sanduhr.'),
}

LERNWEG206 = {
    'denkraum-material/Lernweg vG 2.06 Vorschlag/bilder/t1-f07-1.png': ('Gehirn mit Blitzen und Netzwerk', 'Schwarzweisses Bild eines durchscheinend wirkenden menschlichen Gehirns vor dunklem Hintergrund, umgeben von elektrischen Blitzen und einem Netz verbundener Punkte.'),
}

ENTWURF = {
    'bilder/muster/kand2.jpg': ('Entwurf Kandidat 2: Gespräch am Holztisch', 'Entwurf in malerischem Stil: Fünf Personen sitzen an einem Holztisch in einem Wohnraum, an der Wand hängt ein abstraktes Bild.'),
    'bilder/muster/kand3.jpg': ('Entwurf Kandidat 3: Runder Tisch, flach', 'Entwurf im flachen Stil: Fünf Personen sitzen an einem runden Tisch zwischen zwei Zimmerpflanzen.'),
    'bilder/muster/ls104_titel.jpg': ('Entwurf LS 1.04 Titel (fotorealistisch)', 'Entwurf: Fünf Personen sitzen bei Tee auf einem Sofa um einen niedrigen Tisch, fotorealistisch.'),
    'bilder/muster/ls_2.12_titel_alt.jpg': ('Frühere Fassung LS 2.12 Titel', 'Frühere Fassung des Titelbilds LS 2.12: Runder Holztisch mit vier grünen Stühlen und Flipchart in einem Raum, ohne Personen.'),
    'bilder/muster/ls_2.14_titel_alt.jpg': ('Frühere Fassung LS 2.14 Titel', 'Frühere Fassung des Titelbilds LS 2.14: Stethoskop, Pinsel, Notizbuch und Würfel mit Gesichtern, dazu Pflanzen.'),
    'bilder/verworfen/ls_2.01_thema1.jpg': ('Verworfen: LS 2.01 Thema 1 (malerisch, dunkel)', 'Verworfen, weil malerisch und dunkel mit weichen Schatten und damit vom flachen Plakatstil abweichend: Frau steigt eine Treppe zu einer dunklen Höhle hinab.'),
    'bilder-gemini/gemini-eingang/verworfen/ls_1.03_kachel.jpg': ('Verworfen: LS 1.03 Kachel (Schloss mit Glanzstreifen)', 'Verworfene Fassung der Kachel LS 1.03: Terrakotta-Schloss mit grünem Bügel und Glanzstreifen, im Hintergrund drei winzige Gesichter auf Felsformen.'),
    'bilder-gemini/gemini-eingang/verworfen/ls_2.13_thema3.jpg': ('Verworfen: LS 2.13 Thema 3 (Schlüsselbund mit Gesicht)', 'Verworfen wegen Gesicht auf dem Anhänger und unklarer Symbole: Schlüsselring mit drei Schlüsseln und Anhänger.'),
}


def foto_eintraege(inv):
    """Gruppiert nach Hash; liefert Liste von Einträgen für Paket eigene-fotos."""
    bj = json.load(open(QUELLE + '/bilder/bilder.json', encoding='utf-8'))
    bymeta = {x['datei']: x for x in bj['bilder']}
    # sprechende Namen aus gemini-benannt, nach Dateistamm ls_x_art
    slug = {}
    for e in inv:
        t = e['pfad'].split('/')
        if len(t) == 3 and t[1] == 'gemini-benannt':
            m = re.match(r'(ls_\d\.\d\d_[a-z0-9]+)__(.+)\.jpg$', t[2])
            slug[m.group(1)] = m.group(2)
    gruppen = collections.OrderedDict()
    for e in inv:
        if e['pfad'].startswith('grafiken/'):
            continue
        gruppen.setdefault(e['sha'], []).append(e)
    eintraege = []
    benutzt_id = set()
    for h, es in gruppen.items():
        es = sorted(es, key=lambda e: (prio(e['pfad']), e['pfad']))
        prim = es[0]['pfad']
        orte = [e['pfad'] for e in es]
        t = prim.split('/')
        eid = id_aus(prim)
        assert eid not in benutzt_id, eid
        benutzt_id.add(eid)
        extra_w = []
        n_zusatz = ''
        if any('gemini-vorlagen' in o for o in orte):
            extra_w.append('vorlage gemini-vorlage vorlagen')
            nr = [o for o in orte if 'gemini-vorlagen' in o][0].split('vorlage')[-1].split('.')[0]
            n_zusatz = ' · zugleich Gemini-Vorlage ' + nr
        if any('/muster/' in o for o in orte) and prio(prim) < 3:
            extra_w.append('muster entwurf')
            n_zusatz += ' · auch als Muster abgelegt'
        gruppe_alias = '; '.join(o for o in orte if o != prim)
        ls = art = None
        if t[0] in ('bilder', 'bilder-gemini') and len(t) == 2:
            meta = bymeta[t[1]]
            ls = meta['ls']
            m = re.match(r'ls_\d\.\d\d_([a-z0-9]+)\.jpg', t[1])
            teil = m.group(1)
            sl = slug.get('ls_%s_%s' % (ls, teil))
            if teil == 'titel':
                k, n = 'Titelbilder', 'LS %s · Titelbild: %s' % (ls, kurz_alt(meta['alt']))
            elif teil == 'kachel':
                k, n = 'Kachelbilder', 'LS %s · Kachel: %s' % (ls, slug_name(sl) if sl else kurz_alt(meta['alt']))
            else:
                k = 'Themenbilder'
                n = 'LS %s · Thema %s: %s' % (ls, teil[-1], slug_name(sl) if sl else kurz_alt(meta['alt']))
            alt = meta['alt']
            w = woerter('ls', ls, 'ls ' + ls, teil, alt, slug_name(sl) if sl else '',
                        {'titel': 'titelbild titel', 'kachel': 'kachelbild kachel', }.get(teil, 'themenbild thema'),
                        'canva' if meta.get('canva_media_id') else '')
            if sl:
                w += ' ' + woerter(sl.replace('-', ' '))
        elif t[0] == 'lernweg-2.05':
            rel = '/'.join(t[1:])
            n0, alt = LERNWEG[rel]
            teil = 'Vorschau' if t[1] == 'vorschau' else 'Pilot'
            k = 'Lernweg 2.05: ' + teil
            n = 'Lernweg 2.05 · %s: %s' % (teil, n0)
            w = woerter('lernweg', 'ls 2.05', '2.05', teil, n0, alt) + ' ' + ('video standbild' if 'video' in t[-1] else '') + (' formular dokument' if 'formular' in t[-1] else '')
        elif t[0] == 'denkraum-material':
            rel = prim
            n0, alt = LERNWEG206[rel]
            k = 'Lernweg 2.06: Vorschlag'
            n = 'Lernweg 2.06 · Vorschlag: %s' % n0
            w = woerter('lernweg', 'ls 2.06', '2.06', 'vorschlag', 'lernweg vorschlag', n0, alt, 'gehirn blitz netzwerk')
        else:
            rel = prim
            n0, alt = ENTWURF[rel]
            k = 'Entwürfe und Verworfenes'
            n = n0
            w = woerter(n0, alt, 'entwurf verworfen muster frühere fassung')
        w = re.sub(r'\s+', ' ', w + ' ' + ' '.join(extra_w)).strip()
        qpfad = os.path.join(QUELLE, prim)
        eintraege.append({'id': eid, 'n': n + n_zusatz, 'w': w, 'k': k, 'quelle': prim,
                          'orte': orte, 'sha': h, 'alt': alt, 'dateiquelle': qpfad})
    return eintraege


# ---------------------------------------------------------------- Teile
def schneide(eintraege, paket, dateipraefix, kat_reihenfolge):
    """Schneidet nach Kategorie in Teile <= TEIL_ZIEL; liefert (teile, index_eintraege)."""
    nach_k = collections.OrderedDict((k, []) for k in kat_reihenfolge)
    for e in eintraege:
        nach_k[e['k']].append(e)
    teile = []
    for k, liste in nach_k.items():
        if not liste:
            continue
        cur, groesse = [], 0
        for e in liste:
            g = len(json.dumps(e, ensure_ascii=False, separators=(',', ':')))
            if cur and groesse + g > TEIL_ZIEL:
                teile.append((k, cur))
                cur, groesse = [], 0
            cur.append(e)
            groesse += g
        if cur:
            teile.append((k, cur))
    return teile


def schreibe_paket(paket, eintraege, kat_reihenfolge, dateibasis, kat_default):
    """eintraege: fertige Einträge (ohne interne Felder). Gibt Verzeichnisdaten zurück."""
    gesamt = len(json.dumps(eintraege, ensure_ascii=False, separators=(',', ':')))
    geteilt = gesamt > 1500 * 1000
    if not geteilt:
        datei = 'material/%s.json' % dateibasis
        schreibe_json(MAT + '/%s.json' % dateibasis,
                      {'v': 1, 'paket': paket, 'k': kat_default, 'eintraege': eintraege})
        return {'teile': [{'datei': datei, 'anzahl': len(eintraege)}], 'index': None,
                'bytes': [os.path.getsize(MAT + '/%s.json' % dateibasis)]}
    teile = schneide(eintraege, paket, dateibasis, kat_reihenfolge)
    teile_ref, idx, groessen = [], [], []
    for i, (k, liste) in enumerate(teile):
        datei = 'material/%s-%02d.json' % (dateibasis, i + 1)
        schreibe_json(MAT + '/%s-%02d.json' % (dateibasis, i + 1),
                      {'v': 1, 'paket': paket, 'k': k, 'eintraege': liste})
        groessen.append(os.path.getsize(MAT + '/%s-%02d.json' % (dateibasis, i + 1)))
        assert groessen[-1] <= TEIL_MAX, (datei, groessen[-1])
        teile_ref.append({'datei': datei, 'anzahl': len(liste)})
        for e in liste:
            idx.append([e['id'], e['n'], e['w'], e['k'], i])
    schreibe_json(MAT + '/%s.index.json' % dateibasis,
                  {'v': 1, 'paket': paket, 'teile': [t['datei'] for t in teile_ref], 'eintraege': idx})
    return {'teile': teile_ref, 'index': 'material/%s.index.json' % dateibasis, 'bytes': groessen}


def kopiere(src, ziel):
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    shutil.copyfile(src, ziel)


# ---------------------------------------------------------------- Icons
ICON_NAMEN = {
    'abgabe': 'Abgabe', 'auge': 'Auge', 'bearbeiten': 'Bearbeiten', 'download': 'Download',
    'einstellungen': 'Einstellungen', 'export': 'Export', 'foto': 'Foto', 'frist': 'Frist',
    'geschafft': 'Geschafft', 'glocke': 'Glocke', 'gruppen': 'Gruppen', 'heute-sonne': 'Heute Sonne',
    'hochladen': 'Hochladen', 'info': 'Info', 'kalender-leer': 'Kalender leer', 'karteikarte': 'Karteikarte',
    'klasse': 'Klasse', 'kontrast': 'Kontrast', 'kopieren': 'Kopieren', 'lernsituation': 'Lernsituation',
    'lernweg': 'Lernweg', 'loeschen': 'Löschen', 'logo': 'Logo', 'lupe': 'Lupe', 'mikrofon': 'Mikrofon',
    'notiz': 'Notiz', 'offline': 'Offline', 'papierkorb': 'Papierkorb', 'plus': 'Plus', 'quiz': 'Quiz',
    'rueckmeldung-frage': 'Rückmeldung Frage', 'rueckmeldung-lob': 'Rückmeldung Lob',
    'schliessen': 'Schliessen', 'schloss': 'Schloss', 'seiten': 'Seiten', 'speichern': 'Speichern',
    'spiel': 'Spiel', 'sprache': 'Sprache', 'stand': 'Stand', 'stapel': 'Stapel', 'stern-leer': 'Stern leer',
    'tabelle': 'Tabelle', 'tastatur': 'Tastatur', 'teilen': 'Teilen', 'tests': 'Tests', 'tipp': 'Tipp',
    'warnung': 'Warnung', 'weg': 'Weg', 'ziel': 'Ziel', 'zurueck': 'Zurück',
}
ICON_K = {
    'Aktionen': 'abgabe bearbeiten download export hochladen kopieren loeschen papierkorb plus schliessen speichern teilen zurueck lupe'.split(),
    'Lernen und Unterricht': 'karteikarte stapel quiz spiel tests lernsituation lernweg ziel stand geschafft tipp notiz klasse gruppen seiten tabelle frist kalender-leer heute-sonne weg'.split(),
    'Rückmeldung und Hinweise': 'rueckmeldung-frage rueckmeldung-lob stern-leer glocke info warnung'.split(),
    'Ansicht und Einstellungen': 'einstellungen kontrast auge offline sprache schloss tastatur mikrofon foto'.split(),
}
ICON_W = {
    'abgabe': 'abgeben einreichen abliefern ablage eingang posteingang aufgabe',
    'auge': 'sehen ansehen sichtbar anzeigen vorschau ansicht',
    'bearbeiten': 'editieren stift schreiben ändern aendern',
    'download': 'herunterladen laden speichern pfeil nach unten',
    'einstellungen': 'optionen zahnrad konfiguration schalter',
    'export': 'exportieren ausgeben senden pfeil heraus',
    'foto': 'bild kamera fotografieren aufnahme',
    'frist': 'termin zeit abgabe datum uhr deadline',
    'geschafft': 'fertig erledigt häkchen haken abgeschlossen bestätigt',
    'glocke': 'benachrichtigung hinweis erinnerung klingel',
    'gruppen': 'gruppe personen team menschen mehrere',
    'heute-sonne': 'heute tag sonne tagesplan morgen',
    'hochladen': 'upload laden pfeil nach oben einfügen',
    'info': 'information hinweis auskunft hilfe',
    'kalender-leer': 'kalender termine datum leer planer',
    'karteikarte': 'karte lernkarte lernen karten',
    'klasse': 'klasse lernende schüler gruppe personen',
    'kontrast': 'hell dunkel ansicht modus barrierefrei',
    'kopieren': 'duplizieren kopie zwei blätter',
    'lernsituation': 'lernsituation ls lernen situation',
    'lernweg': 'weg pfad route lernen schritte',
    'loeschen': 'löschen entfernen kreis kreuz abbrechen',
    'logo': 'logo marke zeichen',
    'lupe': 'suchen suche finden vergrössern',
    'mikrofon': 'sprechen aufnahme audio ton diktieren',
    'notiz': 'notizen merken zettel schreiben',
    'offline': 'ohne internet getrennt verbindung',
    'papierkorb': 'löschen entfernen abfall eimer',
    'plus': 'hinzufügen neu dazu addieren',
    'quiz': 'frage fragen test spiel wissen',
    'rueckmeldung-frage': 'frage feedback sprechblase rückfrage',
    'rueckmeldung-lob': 'lob feedback sprechblase häkchen gut',
    'schliessen': 'schliessen zu kreuz beenden x',
    'schloss': 'sperre gesperrt sicher passwort schlüssel datenschutz',
    'seiten': 'seite blätter dokument seiten',
    'speichern': 'sichern diskette ablegen',
    'spiel': 'spielen spass übung',
    'sprache': 'sprechen sprechblase sprachen globus',
    'stand': 'stand fortschritt status',
    'stapel': 'stapel karten ablage schichten',
    'stern-leer': 'stern favorit merken bewertung',
    'tabelle': 'tabelle raster zeilen spalten',
    'tastatur': 'tippen schreiben eingabe tasten',
    'teilen': 'weitergeben senden freigeben',
    'tests': 'prüfung test kontrolle lernkontrolle',
    'tipp': 'hinweis idee glühbirne rat',
    'warnung': 'achtung warnen dreieck vorsicht gefahr',
    'weg': 'weg pfad route richtung',
    'ziel': 'ziel zielscheibe lernziel treffer',
    'zurueck': 'zurück pfeil links zurückgehen',
}


def saeubere_svg_innen(s):
    s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    s = re.sub(r'<(script|foreignObject|metadata)\b.*?</\1>', '', s, flags=re.S | re.I)
    s = re.sub(r'\son\w+="[^"]*"', '', s)
    s = re.sub(r'\s(xlink:)?href="(?!#)[^"]*"', '', s)
    s = re.sub(r'\sclass="[^"]*"', '', s)
    return s.strip()


def svg_teile(pfad):
    t = open(pfad, encoding='utf-8').read()
    m = re.match(r'\s*<svg ([^>]*)>(.*)</svg>\s*$', t, re.S)
    return m.group(1), saeubere_svg_innen(m.group(2))


# ---------------------------------------------------------------- Hauptprogramm
def main():
    for d in (OUT_BILD, OUT_LIZ):
        os.makedirs(d, exist_ok=True)
    # alte eigene Ausgaben entfernen (nur eigene Dateien)
    for f in os.listdir(MAT):
        if f.startswith('eigene-') and f.endswith('.json'):
            os.remove(os.path.join(MAT, f))
    for f in os.listdir(OUT_BILD):
        os.remove(os.path.join(OUT_BILD, f))

    inv = inventar()
    schreibe_json(INV, {'stand': HEUTE, 'quelle': QUELLE, 'dateien': inv})

    # ---------- Fotos
    fe = foto_eintraege(inv)
    ausgabe = []
    for e in fe:
        ziel = OUT_BILD + '/' + e['id'] + '.jpg'
        kopiere(e['dateiquelle'], ziel)
        b, h = sips_masse(ziel)
        ausgabe.append({'id': e['id'], 'n': e['n'], 'w': e['w'], 'k': e['k'],
                        'd': 'material/eigene/' + e['id'] + '.jpg', 't': vorschau(ziel),
                        'b': b, 'h': h, 'alt': e['alt']})
    KATF = ['Titelbilder', 'Themenbilder', 'Kachelbilder', 'Lernweg 2.05: Vorschau',
            'Lernweg 2.05: Pilot', 'Entwürfe und Verworfenes', 'Lernweg 2.06: Vorschlag']
    rf = schreibe_paket('eigene-fotos', ausgabe, KATF, 'eigene-fotos', 'Titelbilder')
    foto_kat = collections.Counter(e['k'] for e in ausgabe)

    # ---------- Illustrationen
    gj = json.load(open(QUELLE + '/grafiken/grafiken.json', encoding='utf-8'))
    gmeta = {x['datei']: x for x in gj}
    ill = []
    kat_ill = {
        'kopf-lernen': 'Kopfbilder', 'kopf-ueben': 'Kopfbilder', 'kopf-kalender': 'Kopfbilder',
        'kopf-notizbuch': 'Kopfbilder', 'kopf-klasse': 'Kopfbilder', 'notizbuch-teekanne-pflanze': 'Kopfbilder',
        'anmeldung': 'Anmeldung und Heute', 'widget-heute': 'Anmeldung und Heute',
    }
    verw_alt = {
        'fehlerseite-mit-gesicht': ('Verworfen: Fehlerseite mit Gesicht', 'Verworfene Fassung der Fehlerseite: umgekippte Teekanne mit Gesicht.'),
        'geschafft-realistisch': ('Verworfen: Geschafft, realistische Fassung', 'Verworfene realistischere Fassung zu «geschafft»: Pflanze mit frischem Trieb neben einem aufgeschlagenen Notizbuch.'),
        'leere-lernwege-realistisch': ('Verworfen: Leere Lernwege, realistische Fassung', 'Verworfene realistischere Fassung zu «leere Lernwege»: Weg mit hölzernem Wegweiser in einer Hügellandschaft.'),
    }
    muster_alt = {
        'kopf-heute-vorschau': ('Muster: Vorschau Kopf Heute', 'Kleine Vorschau (199 mal 112 Bildpunkte) des Kopfbilds «Heute» aus der Mustersammlung.'),
        'leer-karten-vorschau': ('Muster: Vorschau leere Karten', 'Kleine Vorschau (199 mal 149 Bildpunkte) des leeren Kartenstapels aus der Mustersammlung.'),
    }
    gr = QUELLE + '/grafiken'
    for sub in ('illustrationen', 'verworfen', 'muster'):
        for f in sorted(os.listdir(gr + '/' + sub)):
            if not f.lower().endswith(BILDENDUNGEN):
                continue
            stamm = re.sub(r'\.[a-z]+$', '', f)
            src = gr + '/' + sub + '/' + f
            if sub == 'illustrationen':
                m = gmeta['illustrationen/' + f]
                k = kat_ill.get(stamm, 'Leere Zustände und Abschluss')
                n = '%s: %s' % (m['einsatzort'], m['alt'])
                alt = m['alt']
                w = woerter(stamm.replace('-', ' '), m['einsatzort'], m['alt'], 'illustration canva ki')
                eid = stamm
            elif sub == 'verworfen':
                n, alt = verw_alt[stamm]
                k = 'Entwürfe und Verworfenes'
                w = woerter(n, alt, 'verworfen entwurf illustration')
                eid = 'verworfen-' + stamm
            else:
                n, alt = muster_alt[stamm]
                k = 'Entwürfe und Verworfenes'
                w = woerter(n, alt, 'muster entwurf vorschau')
                eid = 'muster-' + stamm
            if f.lower().endswith('.webp'):
                ziel = OUT_BILD + '/ill-' + eid + '.jpg'
                r = subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '90', src, '--out', ziel],
                                   capture_output=True, text=True)
                if r.returncode != 0 or not os.path.exists(ziel):
                    raise SystemExit('sips kann webp nicht lesen: ' + f + ' ' + r.stderr)
                d = 'material/eigene/ill-' + eid + '.jpg'
            else:
                ziel = OUT_BILD + '/ill-' + eid + '.png'
                kopiere(src, ziel)
                d = 'material/eigene/ill-' + eid + '.png'
            b, h = sips_masse(ziel)
            ill.append({'id': eid, 'n': n, 'w': w, 'k': k, 'd': d, 't': vorschau(ziel),
                        'b': b, 'h': h, 'alt': alt, '_src': 'grafiken/%s/%s' % (sub, f)})
    KATI = ['Kopfbilder', 'Leere Zustände und Abschluss', 'Anmeldung und Heute', 'Entwürfe und Verworfenes']
    ill_out = [dict((a, b) for a, b in e.items() if not a.startswith('_')) for e in ill]
    ri = schreibe_paket('eigene-illustrationen', ill_out, KATI, 'eigene-illustrationen', 'Kopfbilder')
    ill_kat = collections.Counter(e['k'] for e in ill_out)
    # Zuordnung Quelle -> Datei für die Prüfung
    zuordnung = {}
    for e in ill:
        zuordnung[e['_src']] = e['d']

    # ---------- Icons
    ic_eintraege, logo_eintraege = [], []
    wurzel_ref = None
    vb_ref = None
    for f in sorted(os.listdir(gr + '/icons')):
        if not f.endswith('.svg'):
            continue
        stamm = f[:-4]
        attr, innen = svg_teile(gr + '/icons/' + f)
        if stamm == 'logo':
            vb = re.search(r'viewBox="([^"]+)"', attr).group(1)
            logo_eintraege.append({'id': 'logo', 'n': 'Logo', 'w': woerter(ICON_W['logo'], 'logo farbig verlauf'),
                                   'k': 'Logo', 's': innen, 'vb': vb})
            continue
        vb = re.search(r'viewBox="([^"]+)"', attr).group(1)
        paare = re.findall(r'(?<![\w-])(fill|stroke|stroke-width|stroke-linecap|stroke-linejoin)="([^"]+)"', attr)
        wz = ' '.join('%s="%s"' % p for p in paare)
        if wurzel_ref is None:
            wurzel_ref, vb_ref = wz, vb
        assert wz == wurzel_ref and vb == vb_ref, f
        k = [kk for kk, v in ICON_K.items() if stamm in v][0]
        ic_eintraege.append({'id': stamm, 'n': ICON_NAMEN[stamm], 'w': woerter(ICON_NAMEN[stamm], ICON_W[stamm]),
                             'k': k, 's': innen})
    KATC = list(ICON_K.keys())
    nach_k = collections.OrderedDict((k, [e for e in ic_eintraege if e['k'] == k]) for k in KATC)
    ic_eintraege = [e for k in KATC for e in nach_k[k]]
    schreibe_json(MAT + '/eigene-icons.json', {'v': 1, 'paket': 'eigene-icons', 'k': 'Aktionen', 'eintraege': ic_eintraege})
    schreibe_json(MAT + '/eigene-logo.json', {'v': 1, 'paket': 'eigene-logo', 'k': 'Logo', 'eintraege': logo_eintraege})
    icon_kat = collections.Counter(e['k'] for e in ic_eintraege)

    # ---------- Lizenztext
    bilder_stand = json.load(open(QUELLE + '/bilder/bilder.json', encoding='utf-8'))['stand']
    herk = sorted(set(x['herkunft'].split(', Medien-Id')[0] for x in gj if x['art'] == 'illustration'))
    ico_herk = sorted(set(x['herkunft'] for x in gj if x['art'] == 'icon'))
    stand_satz = bilder_stand
    liz = []
    liz.append('Eigenes Material (David Basic): Herkunftsangaben aus den Dateien des Ordners BFS/lernende-app/inhalte')
    liz.append('')
    liz.append('Stand der Angaben im Werkzeug: %s' % HEUTE)
    liz.append('')
    liz.append('1. Fotos (Paket eigene-fotos), gelesen in inhalte/bilder/bilder.json (Feld «stand»):')
    liz.append('   ' + stand_satz)
    liz.append('')
    liz.append('2. Illustrationen (Paket eigene-illustrationen), gelesen in inhalte/grafiken/grafiken.json (Feld «herkunft»):')
    for hk in herk:
        liz.append('   ' + hk)
    liz.append('   Jede Illustration trägt dort eine eigene Medien-Id (Canva).')
    liz.append('   Aus inhalte/grafiken/EINBAU.md, Abschnitt «Offene Mängel»:')
    liz.append('   «Nutzungsrechte der Canva-KI-Bilder: Die Canva-Hilfe sagt, Sie besitzen das Erzeugte, wenn Sie die Nutzungsbedingungen einhalten. Exklusivrechte gibt es nicht, die Rechtslage für KI-Inhalte unterscheidet sich je nach Land. Für eine öffentliche Plattform nicht abschliessend geklärt, bleibt offen.»')
    liz.append('')
    liz.append('3. Icons und Logo (Pakete eigene-icons, eigene-logo), gelesen in inhalte/grafiken/grafiken.json (Feld «herkunft»):')
    for hk in ico_herk:
        liz.append('   ' + hk)
    liz.append('   Zehn Icons (auge, foto, logo, mikrofon, quiz, schliessen, spiel, stand, tabelle, weg) haben in grafiken.json keinen Eintrag; für sie gibt es keine Herkunftsangabe ausser dem Ordner.')
    liz.append('')
    liz.append('4. Lernweg 2.05 (Vorschau, Pilot) und Entwürfe/Verworfenes:')
    liz.append('   Für diese Bilder gibt es keine Herkunftsangabe in bilder.json oder grafiken.json. Die Bilder im Ordner bilder/muster und die Standbilder der Videos sind nicht einzeln belegt.')
    liz.append('   Die Seiten «formular-1» bis «formular-3» zeigen ein Meldeformular; die Kopfzeile nennt die Kindes- und Erwachsenenschutzbehörde Basel-Stadt. Wer die Rechte an diesem Formular hält, ist in den Dateien nicht belegt.')
    liz.append('')
    liz.append('Hinweis: Dieses Material ist Davids eigenes Material. Die Nutzungsrechte an den KI-erzeugten Bildern (Canva, Gemini) sind laut den Angaben oben offen; vor einer Weitergabe ausserhalb der eigenen Lehre prüfen.')
    open(OUT_LIZ + '/eigenes.txt', 'w', encoding='utf-8').write('\n'.join(liz) + '\n')

    # ---------- Verzeichnis
    gemeinsam = {'sprache': 'de', 'lizenz': 'eigenes Material', 'lizenzDatei': 'material/lizenzen/eigenes.txt',
                 'quelle': 'Ordner BFS/lernende-app/inhalte', 'urheber': 'David Basic (eigenes Material)',
                 'fassung': 'Stand 04.11.2026', 'nennung': None, 'geprueft': HEUTE}
    ill_beleg = ('Herkunft laut grafiken.json: «Canva KI (generate-image)», je Bild mit Medien-Id; '
                 'laut bilder.json (Fotos): «' + stand_satz.split('; ')[-1] + '»; '
                 'laut EINBAU.md: Nutzungsrechte der Canva-KI-Bilder nicht abschliessend geklärt. Siehe lizenzDatei.')
    verz = []
    verz.append(dict({'id': 'eigene-fotos', 'name': 'Eigene Fotos und Bilder', 'reiter': 'fotos', 'art': 'bild',
                      'anzahl': len(ausgabe), 'teile': rf['teile'], 'index': rf['index'],
                      'beleg': 'bilder.json, Feld «stand»: «' + stand_satz + '»'}, **gemeinsam))
    verz.append(dict({'id': 'eigene-illustrationen', 'name': 'Eigene Illustrationen', 'reiter': 'illustrationen',
                      'art': 'bild', 'anzahl': len(ill_out), 'teile': ri['teile'], 'index': ri['index'],
                      'beleg': ill_beleg}, **gemeinsam))
    verz.append(dict({'id': 'eigene-icons', 'name': 'Eigene Icons', 'reiter': 'icons', 'art': 'linie',
                      'anzahl': len(ic_eintraege), 'vb': vb_ref, 'wurzel': wurzel_ref,
                      'teile': [{'datei': 'material/eigene-icons.json', 'anzahl': len(ic_eintraege)}], 'index': None,
                      'beleg': 'grafiken.json, Feld «herkunft»: «selbst gezeichnet (SVG, currentColor)»; zehn Icons ohne Eintrag dort. Siehe lizenzDatei.'}, **gemeinsam))
    verz.append(dict({'id': 'eigene-logo', 'name': 'Eigenes Logo', 'reiter': 'icons', 'art': 'farbe',
                      'anzahl': 1, 'vb': '0 0 100 100',
                      'teile': [{'datei': 'material/eigene-logo.json', 'anzahl': 1}], 'index': None,
                      'beleg': 'Logo liegt in grafiken/icons/logo.svg; in grafiken.json ohne Eintrag und ohne Herkunftsangabe. Siehe lizenzDatei.'}, **gemeinsam))
    schreibe_json(VERZ, verz)

    # Zahlen
    zahlen = {
        'fotos': {'eintraege': len(ausgabe), 'kategorien': dict(foto_kat), 'teile': rf, },
        'illustrationen': {'eintraege': len(ill_out), 'kategorien': dict(ill_kat), 'teile': ri},
        'icons': {'eintraege': len(ic_eintraege), 'kategorien': dict(icon_kat)},
        'zuordnung_grafiken': zuordnung,
    }
    schreibe_json(P + '/material-bau/werkzeug/eigenes_zahlen.json', zahlen)
    shutil.rmtree(TMP, ignore_errors=True)
    print(json.dumps({k: v for k, v in zahlen.items() if k != 'zuordnung_grafiken'}, ensure_ascii=False, indent=1))


main()
