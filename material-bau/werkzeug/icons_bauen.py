#!/usr/bin/env python3
# Baut die Icon-Pakete als Datendateien (siehe MATERIAL-REGELN.md, Datenvertrag).
# Aufruf: python3 -I icons_bauen.py
# Liest nur die entpackten npm-Pakete unter roh/<paket>/pkg/package (nichts wird ausgefuehrt).
import json, os, re, sys, shutil, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pfad_lib import runde_attribute

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
ROH = P + '/material-bau/roh'
OUT = P + '/material'
VERZ = P + '/material-bau/verzeichnis/icons.json'
HEUTE = '2026-11-28'
TEIL_MAX = 1900000      # Zielgroesse eines Teils in Bytes (Grenze 3 MB)
INDEX_AB = 1500000      # ab dieser Gesamtgroesse in Teile schneiden

STAT = collections.defaultdict(collections.Counter)   # Paket -> was entfernt/ersetzt wurde

def pkg(name):
    return ROH + '/' + name + '/pkg/package'

def lies(pfad):
    with open(pfad, encoding='utf-8') as f:
        return f.read()

# ---------------------------------------------------------------- SVG saeubern
ROOT_RE = re.compile(r'<svg\b([^>]*)>(.*)</svg>\s*$', re.S)
ATTR_RE = re.compile(r'([\w:.-]+)\s*=\s*"([^"]*)"')
ROOT_WEG = set(['xmlns', 'xmlns:xlink', 'width', 'height', 'class', 'viewBox', 'aria-hidden',
                'data-slot', 'role', 'focusable', 'version', 'id', 'xml:space'])
# Runden: seit 28.11.2026 ueber pfad_lib (Pfade werden in Befehle und Argumente zerlegt, Flags bleiben).
# Frueher (icons_bauen_alt_defekt.py, Z. 29-40 und 63) lief eine Regex ueber den ganzen Text und rundete jedes
# Zahlenwort einzeln; dabei wurden Bogen-Flags ohne Trenner («0 019.412») als Zahl gelesen und beschaedigt.

def saeubern(paket, inner):
    z = STAT[paket]
    def sub(rx, ers, text, name, flags=re.S | re.I):
        neu, n = re.subn(rx, ers, text, flags=flags)
        if n:
            z[name] += n
        return neu
    t = inner
    t = sub(r'<!--.*?-->', '', t, 'kommentar')
    t = sub(r'<script\b.*?</script\s*>', '', t, 'script')
    t = sub(r'<script\b[^>]*/>', '', t, 'script')
    t = sub(r'<foreignObject\b.*?</foreignObject\s*>', '', t, 'foreignObject')
    t = sub(r'<(title|desc|metadata)\b.*?</\1\s*>', '', t, 'metadaten')
    t = sub(r'<style\b[^>]*>(?:(?!</style>).)*?(@import|url\()(?:(?!</style>).)*?</style\s*>', '', t, 'style-extern')
    t = sub(r'<(sodipodi|inkscape|dc|cc|rdf):[^>]*?/>', '', t, 'editor')
    t = sub(r'<(sodipodi|inkscape|dc|cc|rdf):[^>]*>.*?</\1:[^>]*>', '', t, 'editor')
    t = sub(r'\s(sodipodi|inkscape|xmlns:[\w]+):?[\w-]*\s*=\s*"[^"]*"', '', t, 'editor-attr')
    t = sub(r'\son[a-z]+\s*=\s*("[^"]*"|\'[^\']*\')', '', t, 'on-attr')
    t = sub(r'\s(xlink:)?href\s*=\s*"(?!#)[^"]*"', '', t, 'href-extern')
    # feste Schwarztoene auf currentColor
    t = sub(r'\b(fill|stroke)\s*=\s*"(#000000|#000|black|#0{6}ff)"', r'\1="currentColor"', t, 'schwarz-zu-currentColor')
    t = runde_attribute(t)
    t = re.sub(r'\s+', ' ', t)
    t = re.sub(r'>\s+<', '><', t)
    t = re.sub(r'\s*/>', '/>', t)
    t = re.sub(r'"\s+>', '">', t)
    return t.strip()

def lies_svg(paket, text):
    """gibt (root-attribute als dict, gesaeubertes Innenleben) zurueck"""
    text = re.sub(r'<\?xml.*?\?>', '', text, flags=re.S)
    text = re.sub(r'<!DOCTYPE.*?>', '', text, flags=re.S)
    text = re.sub(r'^\s*<!--.*?-->', '', text, flags=re.S)
    m = ROOT_RE.search(text.strip())
    if not m:
        raise ValueError('kein svg: ' + text[:80])
    a = collections.OrderedDict(ATTR_RE.findall(m.group(1)))
    return a, saeubern(paket, m.group(2))

def worte(*teile):
    seen = set()
    out = []
    for t in teile:
        if not t:
            continue
        if isinstance(t, str):
            t = [t]
        for w in t:
            w = str(w).strip().lower()
            if not w or w.startswith('*') or w.startswith('$') or w.startswith('dhis2:'):
                continue
            for x in ([w] + re.split(r'[-_\s]+', w)):
                if x and x not in seen:
                    seen.add(x)
                    out.append(x)
    return ' '.join(out)

# ---------------------------------------------------------------- Paket schreiben
def dumpe(o):
    return json.dumps(o, separators=(',', ':'), ensure_ascii=False)

def schreibe(pid, name, eintraege, std_vb, wurzel_attr, art, meta):
    """eintraege: Liste von dict(id,n,w,k,s[,vb]). Schreibt Teile (+ Index) und liefert den Verzeichnis-Eintrag."""
    # eindeutige ids
    ids = collections.Counter(e['id'] for e in eintraege)
    dup = [i for i, c in ids.items() if c > 1]
    if dup:
        raise ValueError(pid + ': doppelte ids ' + str(dup[:5]))
    for e in eintraege:
        if e.get('vb') == std_vb:
            del e['vb']
        ws = [x for x in e['w'].split(' ') if not (x in (e['n'].lower(), e['id'].lower()) and re.search(r'[-_]', x))]
        e['w'] = ' '.join(ws)
    eintraege.sort(key=lambda e: (e['k'], e['n'], e['id']))
    def zeile(e):
        o = collections.OrderedDict()
        for k in ('id', 'n', 'w', 'k', 's', 'vb'):
            if k in e:
                o[k] = e[k]
        return o
    gesamt = len(dumpe([zeile(e) for e in eintraege]).encode('utf-8'))
    teile = []   # Liste von Listen von Eintraegen
    if gesamt <= INDEX_AB:
        teile = [eintraege]
    else:
        # nach Kategorie bündeln; passt eine Kategorie nicht mehr in den Teil, neuer Teil; zu grosse Kategorien werden fortlaufend geschnitten
        kats = collections.OrderedDict()
        for e in eintraege:
            kats.setdefault(e['k'], []).append(e)
        aktuell, gr = [], 0
        def flush():
            return
        for k, liste in kats.items():
            gk = sum(len(dumpe(zeile(e)).encode('utf-8')) + 1 for e in liste)
            if gr + gk <= TEIL_MAX:
                aktuell += liste
                gr += gk
                continue
            if gk <= TEIL_MAX:
                if aktuell:
                    teile.append(aktuell)
                aktuell, gr = list(liste), gk
                continue
            # Kategorie selbst zu gross: fortlaufend schneiden
            if aktuell and gr > TEIL_MAX * 0.6:
                teile.append(aktuell)
                aktuell, gr = [], 0
            for e in liste:
                g = len(dumpe(zeile(e)).encode('utf-8')) + 1
                if gr + g > TEIL_MAX:
                    teile.append(aktuell)
                    aktuell, gr = [], 0
                aktuell.append(e)
                gr += g
        if aktuell:
            teile.append(aktuell)
    td = []
    for i, tl in enumerate(teile):
        fn = 'material/%s%s.json' % (pid, '' if gesamt <= INDEX_AB else '-%02d' % (i + 1))
        ks = sorted(set(e['k'] for e in tl))
        doc = collections.OrderedDict()
        doc['v'] = 1
        doc['paket'] = pid
        if len(ks) == 1:
            doc['k'] = ks[0]
        doc['eintraege'] = [zeile(e) for e in tl]
        s = dumpe(doc)
        with open(P + '/' + fn, 'w', encoding='utf-8') as f:
            f.write(s)
        td.append({'datei': fn, 'anzahl': len(tl)})
    index = None
    if gesamt > INDEX_AB:
        index = 'material/%s.index.json' % pid
        idx = {'v': 1, 'paket': pid, 'teile': [t['datei'] for t in td], 'eintraege': []}
        for i, tl in enumerate(teile):
            for e in tl:
                idx['eintraege'].append([e['id'], e['n'], e['w'], e['k'], i])
        with open(P + '/' + index, 'w', encoding='utf-8') as f:
            f.write(dumpe(idx))
    v = collections.OrderedDict()
    v['id'] = pid
    v['name'] = name
    v['reiter'] = 'icons'
    v['art'] = art
    v['anzahl'] = len(eintraege)
    v['vb'] = std_vb
    v['wurzel'] = wurzel_attr
    v['teile'] = td
    v['index'] = index
    v['sprache'] = 'en'
    for k in ('lizenz', 'lizenzDatei', 'quelle', 'urheber', 'fassung', 'nennung'):
        v[k] = meta.get(k)
    v['geprueft'] = HEUTE
    v['beleg'] = meta['beleg']
    return v

def wurzel_string(a):
    return ' '.join('%s="%s"' % (k, v) for k, v in a.items() if k not in ROOT_WEG)

def sammle(paketname, dateien, wurzel_fix=None, entferne_fill_cc=False):
    """dateien: Liste (id, pfad). Liefert (Liste (id, attrs, vb, inner), std_vb, std_wurzel)."""
    roh = []
    vbs = collections.Counter()
    wus = collections.Counter()
    for i, pf in dateien:
        a, inner = lies_svg(paketname, lies(pf))
        vb = a.get('viewBox')
        wu = wurzel_string(a)
        vbs[vb] += 1
        wus[wu] += 1
        roh.append((i, wu, vb, inner))
    std_vb = vbs.most_common(1)[0][0]
    std_wu = wus.most_common(1)[0][0]
    return roh, std_vb, std_wu, vbs, wus

def fertig(paketname, roh, std_vb, std_wu, wurzel_fix=None, fill_cc=False):
    """Wendet Abweichungen an: abweichende Wurzel wird als <g …> um das Innenleben gelegt."""
    out = {}
    abw = 0
    for i, wu, vb, inner in roh:
        s = inner
        if wu != std_wu:
            abw += 1
            raise ValueError('%s: Wurzel weicht ab bei %s: %r gegen %r' % (paketname, i, wu, std_wu))
        if fill_cc:
            s = s.replace(' fill="currentColor"', '')
        out[i] = (s, vb)
    return out

def datei_liste(ordner, suffix='.svg', filt=None):
    out = []
    for fn in sorted(os.listdir(ordner)):
        if fn.endswith(suffix) and (filt is None or filt(fn)):
            out.append((fn[:-len(suffix)], ordner + '/' + fn))
    return out

def kopiere_lizenz(quelle, name):
    os.makedirs(OUT + '/lizenzen', exist_ok=True)
    shutil.copyfile(quelle, OUT + '/lizenzen/' + name + '.txt')

def lies_json(pf):
    with open(pf, encoding='utf-8') as f:
        return json.load(f)

VERZEICHNIS = []
BERICHT = collections.OrderedDict()   # Messwerte fuer den Bericht

# ---------------------------------------------------------------- 1. Lucide
def lucide():
    d = pkg('lucide-static')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    tags = lies_json(d + '/tags.json')
    # Kategorien und Alias-Namen aus dem offiziellen GitHub-Tarball (gleiche Fassung), da das npm-Paket keine Kategorien enthaelt
    gh = None
    for e in os.listdir(ROH + '/lucide-github/x'):
        gh = ROH + '/lucide-github/x/' + e + '/icons'
    meta = {}
    aliase = {}
    for fn in os.listdir(gh):
        if fn.endswith('.json'):
            j = lies_json(gh + '/' + fn)
            meta[fn[:-5]] = j
            for a in j.get('aliases', []):
                nm = a['name'] if isinstance(a, dict) else a
                aliase[nm] = fn[:-5]
    KAT = {'accessibility': 'Barrierefreiheit', 'account': 'Konto', 'animals': 'Tiere', 'arrows': 'Pfeile',
           'brands': 'Marken', 'buildings': 'Gebäude', 'charts': 'Diagramme', 'communication': 'Kommunikation',
           'connectivity': 'Verbindung', 'cursors': 'Mauszeiger', 'design': 'Gestaltung', 'development': 'Entwicklung',
           'devices': 'Geräte', 'emoji': 'Emoji', 'files': 'Dateien', 'finance': 'Finanzen',
           'food-beverage': 'Essen und Trinken', 'gaming': 'Spiele', 'home': 'Haus und Wohnen', 'layout': 'Layout',
           'mail': 'Post', 'math': 'Mathematik', 'medical': 'Medizin', 'multimedia': 'Multimedia', 'music': 'Musik',
           'nature': 'Natur', 'navigation': 'Navigation', 'notifications': 'Hinweise', 'people': 'Menschen',
           'photography': 'Fotografie', 'science': 'Wissenschaft', 'seasons': 'Jahreszeiten', 'security': 'Sicherheit',
           'shapes': 'Formen', 'shopping': 'Einkaufen', 'social': 'Soziales', 'sports': 'Sport',
           'sustainability': 'Nachhaltigkeit', 'letters-digits': 'Buchstaben und Ziffern', 'logistics': 'Logistik', 'ai': 'KI', 'education': 'Bildung', 'text': 'Text', 'time': 'Zeit', 'tools': 'Werkzeuge',
           'transportation': 'Verkehr', 'travel': 'Reisen', 'weather': 'Wetter', 'layout-grid': 'Layout',
           'time-calendar': 'Zeit und Kalender', 'gestures': 'Gesten', 'cursors-selection': 'Auswahl', 'code': 'Code',
           'security-safety': 'Sicherheit'}
    def loese(name, feld, tief=0):
        j = meta.get(name)
        if j is None or tief > 8:
            return []
        out = []
        for x in j.get(feld, []) or []:
            x = str(x)
            if x.startswith('$extends:'):
                out += loese(x[9:], feld, tief + 1)
            elif x.startswith('$'):
                continue
            else:
                out.append(x)
        return out
    fehlend = set()
    dateien = datei_liste(d + '/icons')
    namen = set(i for i, _ in dateien)
    roh, std_vb, std_wu, vbs, wus = sammle('lucide', [(i, p) for i, p in dateien])
    fert = fertig('lucide', roh, std_vb, std_wu)
    eintr = []
    ohne_meta = []
    alias_zahl = 0
    alias_verschieden = []
    for i, (s, vb) in fert.items():
        if i in aliase and i not in meta:
            if aliase[i] in fert and fert[aliase[i]][0] == s:
                alias_zahl += 1
                continue        # Alias-Datei mit gleichem Inhalt: Name wandert in die Suchwoerter des Originals
            alias_verschieden.append(i)
        j = meta.get(i) or meta.get(aliase.get(i, ''))
        if j is None:
            ohne_meta.append(i)
            kat, extra = 'Sonstiges', []
        else:
            cats = loese(i, 'categories')
            kat = KAT.get(cats[0]) if cats else 'Sonstiges'
            if cats and not kat:
                fehlend.add(cats[0])
                kat = cats[0]
            extra = cats
        al = [a for a, o in aliase.items() if o == i]
        eintr.append({'id': i, 'n': i, 'w': worte(i, tags.get(i, []), loese(i, 'tags'), al, extra),
                      'k': kat or 'Sonstiges', 's': s, 'vb': vb})
    BERICHT['lucide'] = {'dateien_im_paket': len(dateien), 'alias_dateien_zusammengelegt': alias_zahl, 'alias_mit_anderem_inhalt_behalten': alias_verschieden,
                         'ohne_kategorie': ohne_meta, 'unbekannte_kategorien': sorted(fehlend)}
    kopiere_lizenz(d + '/LICENSE', 'lucide')
    VERZEICHNIS.append(schreibe('lucide', 'Lucide', eintr, std_vb, std_wu, 'linie', dict(
        lizenz='ISC', lizenzDatei='material/lizenzen/lucide.txt', quelle='https://lucide.dev',
        urheber='Lucide Contributors (Teile von Cole Bemis, Feather, MIT)', fassung=fassung, nennung=None,
        beleg='LICENSE im npm-Paket lucide-static@%s (ISC; Feather-Teile MIT, im selben Text); Kategorien und Alias-Namen aus icons/*.json im GitHub-Tarball lucide-icons/lucide Tag %s' % (fassung, fassung))))

# ---------------------------------------------------------------- 2. Health Icons
def healthicons():
    d = pkg('healthicons')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    meta = lies_json(d + '/public/icons/meta-data.json')
    KAT = {'blood': 'Blut', 'body': 'Körper', 'conditions': 'Krankheitsbilder', 'contraceptives': 'Verhütung',
           'devices': 'Geräte', 'diagnostics': 'Diagnostik', 'emotions': 'Gefühle', 'exercise': 'Bewegung',
           'graphs': 'Diagramme', 'medications': 'Medikamente', 'nutrition': 'Ernährung', 'objects': 'Gegenstände',
           'people': 'Menschen', 'places': 'Orte', 'ppe': 'Schutzausrüstung', 'shapes': 'Formen',
           'specialties': 'Fachrichtungen', 'symbols': 'Symbole', 'typography': 'Schrift', 'vehicles': 'Fahrzeuge',
           'zoonoses': 'Tierkrankheiten'}
    kopiere_lizenz(d + '/LICENSE', 'healthicons')
    for stil, pid, name, art in (('outline', 'healthicons-outline', 'Health Icons (Linie)', 'flaeche'),
                                 ('filled', 'healthicons-filled', 'Health Icons (gefüllt)', 'flaeche')):
        dateien = []
        info = {}
        fehlt = []
        for m in meta:
            pf = d + '/public/icons/svg/%s/%s.svg' % (stil, m['path'])
            if not os.path.exists(pf):
                fehlt.append(m['path'])
                continue
            dateien.append((m['id'], pf))
            info[m['id']] = m
        roh, std_vb, std_wu, vbs, wus = sammle(pid, dateien)
        fert = fertig(pid, roh, std_vb, std_wu)
        # Wurzel fill=none, jedes Element fill=currentColor: Attribut aus den Elementen nehmen, Wurzel auf currentColor
        if std_wu == 'fill="none"' and all(len(re.findall(r'<(?!/)\w+', s)) == s.count(' fill="currentColor"') for s, _ in fert.values()):
            fert = dict((i, (s.replace(' fill="currentColor"', ''), vb)) for i, (s, vb) in fert.items())
            std_wu = 'fill="currentColor"'
            STAT[pid]['fill-in-wurzel'] = len(fert)
        eintr = []
        for i, (s, vb) in fert.items():
            m = info[i]
            eintr.append({'id': i, 'n': m.get('title') or i, 'w': worte(m.get('title'), i, m.get('tags', []), m['category']),
                          'k': KAT.get(m['category'], m['category']), 's': s, 'vb': vb})
        BERICHT[pid] = {'meta_eintraege': len(meta), 'ohne_datei': fehlt}
        VERZEICHNIS.append(schreibe(pid, name, eintr, std_vb, std_wu, art, dict(
            lizenz='CC0 1.0 (Icons); MIT nur für den Code der Website', lizenzDatei='material/lizenzen/healthicons.txt',
            quelle='https://healthicons.org', urheber='Health Icons Project (Resolve to Save Lives), Icons gemeinfrei',
            fassung=fassung, nennung=None,
            beleg='LICENSE im npm-Paket healthicons@%s: «The icons … are in the public domain under CC0 1.0 Universal»' % fassung)))

# ---------------------------------------------------------------- 3. Tabler
def tabler():
    d = pkg('tabler-icons')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    meta = lies_json(d + '/icons.json')
    KAT = {'System': 'System', 'Devices': 'Geräte', 'Brand': 'Marken', 'Design': 'Gestaltung', 'Arrows': 'Pfeile',
           'Map': 'Karte', 'Document': 'Dokumente', 'E-commerce': 'Onlinehandel', 'Letters': 'Buchstaben',
           'Text': 'Text', 'Numbers': 'Zahlen', 'Shapes': 'Formen', 'Media': 'Medien',
           'Communication': 'Kommunikation', 'Buildings': 'Gebäude', 'Food': 'Essen', 'Vehicles': 'Fahrzeuge',
           'Math': 'Mathematik', 'Health': 'Gesundheit', 'Sport': 'Sport', 'Currencies': 'Währungen',
           'Development': 'Entwicklung', 'Database': 'Datenbank', 'Weather': 'Wetter', 'Photography': 'Fotografie',
           'Mood': 'Stimmung', 'Nature': 'Natur', 'Games': 'Spiele', 'Computers': 'Computer', 'Laundry': 'Wäsche',
           'Charts': 'Diagramme', 'Symbols': 'Symbole', 'Badges': 'Abzeichen', 'Version control': 'Versionsverwaltung',
           'Animals': 'Tiere', 'Electrical': 'Elektrik', 'Gender': 'Geschlecht', 'Gestures': 'Gesten',
           'Extensions': 'Erweiterungen', 'Zodiac': 'Tierkreis', 'Logic': 'Logik'}
    kopiere_lizenz(d + '/LICENSE', 'tabler')
    for stil, pid, name, art in (('outline', 'tabler-outline', 'Tabler Icons (Linie)', 'linie'),
                                 ('filled', 'tabler-filled', 'Tabler Icons (gefüllt)', 'flaeche')):
        dateien = datei_liste(d + '/icons/' + stil)
        roh, std_vb, std_wu, vbs, wus = sammle(pid, dateien)
        # Platzhalter-Rahmen <path stroke="none" d="M0 0h24v24H0z"/> entfernen (unsichtbar)
        fert = {}
        for i, wu, vb, inner in roh:
            neu = re.sub(r'<path stroke="none" d="M0 0h24v24H0z"(?: fill="none")?/>', '', inner)
            if neu != inner:
                STAT[pid]['platzhalter-rahmen'] += 1
            if wu != std_wu:
                raise ValueError('Tabler Wurzel weicht ab ' + i)
            fert[i] = (neu, vb)
        eintr = []
        ohne = []
        for i, (s, vb) in fert.items():
            m = meta.get(i)
            if m is None:
                ohne.append(i)
                kat, tg = 'Sonstiges', []
            else:
                kat = KAT.get(m['category'], m['category'])
                tg = m.get('tags', [])
            if i.startswith('brand-') and kat != 'Marken':
                kat = 'Marken'
            eintr.append({'id': i, 'n': i, 'w': worte(i, tg), 'k': kat, 's': s, 'vb': vb})
        BERICHT[pid] = {'ohne_meta': ohne, 'marken': sum(1 for e in eintr if e['k'] == 'Marken')}
        VERZEICHNIS.append(schreibe(pid, name, eintr, std_vb, std_wu, art, dict(
            lizenz='MIT', lizenzDatei='material/lizenzen/tabler.txt', quelle='https://tabler.io/icons',
            urheber='Paweł Kuna', fassung=fassung, nennung=None,
            beleg='LICENSE im npm-Paket @tabler/icons@%s (MIT, Copyright 2020-2026 Paweł Kuna). Markenlogos (brand-*) stehen in der Kategorie «Marken»; Markenrecht der Inhaber bleibt unberührt.' % fassung)))

# ---------------------------------------------------------------- 4. Phosphor
def phosphor():
    d = pkg('phosphor-icons-core')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    dts = lies(d + '/dist/icons.d.ts')
    types = lies(d + '/dist/types.d.ts')
    enum = {}
    m = re.search(r'enum IconCategory \{(.*?)\}', types, re.S)
    for a, b in re.findall(r'(\w+)\s*=\s*"([^"]*)"', m.group(1)):
        enum[a] = b
    KAT = {'arrows': 'Pfeile', 'brands': 'Marken', 'commerce': 'Handel', 'communications': 'Kommunikation',
           'design': 'Gestaltung', 'technology & development': 'Technik und Entwicklung', 'editor': 'Textbearbeitung',
           'finances': 'Finanzen', 'games': 'Spiele', 'health & wellness': 'Gesundheit', 'maps & travel': 'Karten und Reisen',
           'media': 'Medien', 'nature': 'Natur', 'objects': 'Gegenstände', 'office': 'Büro', 'people': 'Menschen',
           'system': 'System', 'weather': 'Wetter'}
    meta = {}
    for blk in re.findall(r'readonly name: "([^"]+)";.*?readonly categories: readonly \[([^\]]*)\];.*?readonly tags: readonly \[([^\]]*)\];', dts, re.S):
        nm, cats, tg = blk
        cl = [enum[c.split('.')[-1].strip()] for c in cats.split(',') if c.strip()]
        tl = re.findall(r'"([^"]*)"', tg)
        meta[nm] = (cl, tl)
    kopiere_lizenz(d + '/LICENSE', 'phosphor')
    gew = [('regular', 'Regular', ''), ('fill', 'Fill', '-fill'), ('bold', 'Bold', '-bold'), ('light', 'Light', '-light'),
           ('thin', 'Thin', '-thin'), ('duotone', 'Duotone', '-duotone')]
    for w, label, suf in gew:
        pid = 'phosphor-' + w
        ordner = d + '/assets/' + w
        dateien = []
        for nm in sorted(meta):
            pf = ordner + '/' + nm + suf + '.svg'
            if os.path.exists(pf):
                dateien.append((nm, pf))
        extra = len([f for f in os.listdir(ordner) if f.endswith('.svg')]) - len(dateien)
        roh, std_vb, std_wu, vbs, wus = sammle(pid, dateien)
        fert = fertig(pid, roh, std_vb, std_wu, fill_cc=(wu_ist_cc(std_wu)))
        eintr = []
        for i, (s, vb) in fert.items():
            cl, tl = meta[i]
            kat = 'Marken' if 'brands' in cl else (KAT[cl[0]] if cl else 'Sonstiges')
            eintr.append({'id': i, 'n': i, 'w': worte(i, tl, cl), 'k': kat, 's': s, 'vb': vb})
        BERICHT[pid] = {'dateien_ohne_meta': extra, 'marken': sum(1 for e in eintr if e['k'] == 'Marken')}
        VERZEICHNIS.append(schreibe(pid, 'Phosphor (%s)' % label, eintr, std_vb, std_wu, 'flaeche', dict(
            lizenz='MIT', lizenzDatei='material/lizenzen/phosphor.txt', quelle='https://phosphoricons.com',
            urheber='Phosphor Icons', fassung=fassung, nennung=None,
            beleg='LICENSE im npm-Paket @phosphor-icons/core@%s (MIT, Copyright 2023 Phosphor Icons). Markenlogos stehen in der Kategorie «Marken».' % fassung)))

def wu_ist_cc(wu):
    return wu == 'fill="currentColor"'

# ---------------------------------------------------------------- 5. Bootstrap Icons
BS_MARKEN = set('''alexa alipay amazon amd android android2 anthropic apple behance bing bluesky bootstrap bootstrap-reboot
browser-chrome browser-edge browser-firefox browser-safari claude css discord dribbble dropbox facebook git github gitlab
google google-play instagram javascript linkedin markdown mastodon medium messenger meta microsoft microsoft-teams
nintendo-switch nvidia openai opencollective paypal perplexity pinterest playstation quora reddit sina-weibo skype slack
snapchat sourceforge spotify stack-overflow steam strava stripe substack telegram tencent-qq threads tiktok trello tux
twitch twitter twitter-x typescript ubuntu unity vimeo wechat whatsapp wikipedia windows wordpress xbox yelp youtube'''.split())

def bootstrap():
    d = pkg('bootstrap-icons')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    dateien = datei_liste(d + '/icons')
    roh, std_vb, std_wu, vbs, wus = sammle('bootstrap-icons', dateien)
    fert = fertig('bootstrap-icons', roh, std_vb, std_wu, fill_cc=True)
    eintr = []
    marken = []
    for i, (s, vb) in fert.items():
        basis = i[:-5] if i.endswith('-fill') else i
        if basis in BS_MARKEN:
            kat = 'Marken'
            marken.append(i)
        else:
            kat = 'Gefüllt' if i.endswith('-fill') else 'Linie'
        eintr.append({'id': i, 'n': i, 'w': worte(i), 'k': kat, 's': s, 'vb': vb})
    BERICHT['bootstrap-icons'] = {'marken': len(marken), 'marken_liste': sorted(marken)}
    kopiere_lizenz(d + '/LICENSE', 'bootstrap')
    VERZEICHNIS.append(schreibe('bootstrap-icons', 'Bootstrap Icons', eintr, std_vb, std_wu, 'flaeche', dict(
        lizenz='MIT', lizenzDatei='material/lizenzen/bootstrap.txt', quelle='https://icons.getbootstrap.com',
        urheber='The Bootstrap Authors', fassung=fassung, nennung=None,
        beleg='LICENSE im npm-Paket bootstrap-icons@%s (MIT, Copyright 2019-2024 The Bootstrap Authors). Kategorien «Linie»/«Gefüllt» aus dem Namensende -fill; Markenlogos von Hand aus der Namensliste in «Marken» gelegt (Paket enthält keine Kategorien).' % fassung)))

# ---------------------------------------------------------------- 6. Heroicons
def heroicons():
    d = pkg('heroicons')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    kopiere_lizenz(d + '/LICENSE', 'heroicons')
    for stil, pid, name, art in (('outline', 'heroicons-outline', 'Heroicons (Linie)', 'linie'),
                                 ('solid', 'heroicons-solid', 'Heroicons (gefüllt)', 'flaeche')):
        dateien = datei_liste(d + '/24/' + stil)
        roh, std_vb, std_wu, vbs, wus = sammle(pid, dateien)
        fert = fertig(pid, roh, std_vb, std_wu, fill_cc=(wu_ist_cc(std_wu)))
        eintr = [{'id': i, 'n': i, 'w': worte(i), 'k': 'Alle', 's': s, 'vb': vb} for i, (s, vb) in fert.items()]
        VERZEICHNIS.append(schreibe(pid, name, eintr, std_vb, std_wu, art, dict(
            lizenz='MIT', lizenzDatei='material/lizenzen/heroicons.txt', quelle='https://heroicons.com',
            urheber='Tailwind Labs, Inc.', fassung=fassung, nennung=None,
            beleg='LICENSE im npm-Paket heroicons@%s (MIT, Copyright Tailwind Labs, Inc.); Paket enthält keine Kategorien und keine Suchwörter, nur Namen' % fassung)))

# ---------------------------------------------------------------- 7. Material Symbols
def material():
    d = pkg('material-symbols-svg-400')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    kopiere_lizenz(d + '/LICENSE', 'material-symbols')
    # 'rounded' bewusst nicht gebaut: alle drei Stile zusammen waeren zusammen mit den anderen Paketen 31,5 MB (Grenze 30 MB), Rounded allein 6,43 MB
    for stil, label in (('outlined', 'Outlined'), ('sharp', 'Sharp')):
        pid = 'material-' + stil
        dateien = datei_liste(d + '/' + stil)
        roh, std_vb, std_wu, vbs, wus = sammle(pid, dateien)
        # Wurzel hat keine Attribute: fill="currentColor" selbst setzen, damit färbbar
        if std_wu != '':
            raise ValueError('Material Wurzel: ' + std_wu)
        eintr = []
        for i, wu, vb, inner in roh:
            kat = 'Gefüllt' if i.endswith('-fill') else 'Linie'
            eintr.append({'id': i, 'n': i, 'w': worte(i), 'k': kat, 's': inner, 'vb': vb})
        VERZEICHNIS.append(schreibe(pid, 'Material Symbols (%s)' % label, eintr, std_vb, 'fill="currentColor"', 'flaeche', dict(
            lizenz='Apache-2.0', lizenzDatei='material/lizenzen/material-symbols.txt',
            quelle='https://fonts.google.com/icons', urheber='Google (Material Symbols), Paket von marella',
            fassung=fassung, nennung=None,
            beleg='LICENSE im npm-Paket @material-symbols/svg-400@%s (Apache License 2.0; package.json: "license": "Apache-2.0"); Gewicht 400; Kategorien «Linie»/«Gefüllt» aus dem Namensende -fill (Paket enthält keine Kategorien)' % fassung)))

# ---------------------------------------------------------------- 8. Font Awesome Free
def fa_yaml_icons(pf):
    """Mini-Leser fuer metadata/icons.yml: Name -> (terms, styles)"""
    res = {}
    cur = None
    mode = None
    for z in lies(pf).split('\n'):
        if re.match(r"^(\S.*):\s*$", z):
            k = z[:-1].strip()
            if k[:1] in "'\"":
                k = k[1:-1]
            cur = k
            res[cur] = {'terms': [], 'styles': [], 'label': '', 'aliases': []}
            mode = None
            continue
        if cur is None:
            continue
        if re.match(r'^  search:\s*$', z):
            mode = None
        elif re.match(r'^    terms:\s*$', z):
            mode = 'terms'
        elif re.match(r'^    names:\s*$', z):
            mode = 'aliases'
        elif re.match(r'^    unicodes:\s*$', z):
            mode = None
        elif re.match(r'^  styles:\s*$', z):
            mode = 'styles'
        elif re.match(r'^  aliases:\s*$', z):
            mode = None
        elif re.match(r'^  (changes|private|voted|unicode|label|search|ligatures|svg|family)\b', z):
            m = re.match(r'^  label:\s*(.*)$', z)
            if m:
                v = m.group(1).strip()
                if v[:1] in "'\"":
                    v = v[1:-1]
                res[cur]['label'] = v
            mode = None
        else:
            m = re.match(r'^\s+- (.*)$', z)
            if m and mode in ('terms', 'styles', 'aliases'):
                v = m.group(1).strip()
                if v[:1] == "'" and v[-1:] == "'":
                    v = v[1:-1].replace("''", "'")
                elif v[:1] == '"' and v[-1:] == '"':
                    v = v[1:-1]
                res[cur][mode].append(v)
    return res

def fa_yaml_kategorien(pf):
    res = {}
    cur = None
    mode = None
    for z in lies(pf).split('\n'):
        m = re.match(r'^([\w-]+):\s*$', z)
        if m:
            cur = m.group(1)
            mode = None
            continue
        if cur is None:
            continue
        if re.match(r'^  icons:\s*$', z):
            mode = 'icons'
            res.setdefault(cur, {'icons': [], 'label': cur})
        elif re.match(r'^  label:', z):
            res.setdefault(cur, {'icons': [], 'label': cur})
            res[cur]['label'] = z.split(':', 1)[1].strip().strip("'\"")
            mode = None
        else:
            m = re.match(r'^    - (.*)$', z)
            if m and mode == 'icons':
                v = m.group(1).strip().strip("'\"")
                res[cur]['icons'].append(v)
    return res

def fontawesome():
    d = pkg('fortawesome-fontawesome-free')
    pj = lies_json(d + '/package.json')
    fassung = pj['version']
    ic = fa_yaml_icons(d + '/metadata/icons.yml')
    kat = fa_yaml_kategorien(d + '/metadata/categories.yml')
    umgekehrt = collections.defaultdict(list)
    for kk, v in kat.items():
        for i in v['icons']:
            umgekehrt[i].append(v['label'])
    kopiere_lizenz(d + '/LICENSE.txt', 'fontawesome')
    eintr = []
    allroh = []
    sammlung = collections.OrderedDict()
    for stil, label in (('solid', 'Solid'), ('regular', 'Regular'), ('brands', 'Marken')):
        dateien = datei_liste(d + '/svgs/' + stil)
        for i, pf in dateien:
            a, inner = lies_svg('fontawesome', lies(pf))
            wu = wurzel_string(a)
            allroh.append((stil, label, i, wu, a.get('viewBox'), inner))
    vbs = collections.Counter(r[4] for r in allroh)
    wus = collections.Counter(r[3] for r in allroh)
    std_vb = vbs.most_common(1)[0][0]
    std_wu = wus.most_common(1)[0][0]
    if len(wus) != 1:
        raise ValueError('FA Wurzeln: ' + str(wus))
    # Wurzel hat kein fill: currentColor auf die Wurzel setzen und aus den Pfaden nehmen
    if std_wu == '':
        std_wu = 'fill="currentColor"'
    alias_von = {}
    for nm, m in ic.items():
        for al in m.get('aliases', []):
            alias_von[al] = nm
    datei = dict(((r[0], r[2]), r) for r in allroh)
    zus_alias = collections.defaultdict(list)
    zusammengelegt = 0
    verschieden = []
    ohne_meta = []
    for stil, label, i, wu, vb, inner in allroh:
        s = inner.replace(' fill="currentColor"', '')
        kan = alias_von.get(i) if i not in ic else None
        if kan is not None:
            r = datei.get((stil, kan))
            if r is not None and r[5] == inner:
                zus_alias[(stil, kan)].append(i)
                zusammengelegt += 1
                continue
            verschieden.append(stil + '/' + i)
        m = ic.get(i) or ic.get(kan or '')
        if m is None:
            ohne_meta.append(stil + '/' + i)
            terms, lab, wk = [], '', i
        else:
            terms, lab, wk = m['terms'], m['label'], (i if i in ic else kan)
        eintr.append({'id': stil + '-' + i, 'n': i, 'w': worte(i, lab, terms, umgekehrt.get(wk, [])),
                      'k': label, 's': s, 'vb': vb, '_st': stil, '_i': i})
    for e in eintr:
        al = zus_alias.get((e['_st'], e['_i']))
        if al:
            e['w'] = (e['w'] + ' ' + worte(al)).strip()
        del e['_st'], e['_i']
    BERICHT['fontawesome'] = {'ohne_meta': ohne_meta, 'viewBoxen': dict(vbs.most_common(12)), 'anzahl_viewBoxen': len(vbs),
                              'solid': sum(1 for r in allroh if r[0] == 'solid'), 'regular': sum(1 for r in allroh if r[0] == 'regular'),
                              'brands': sum(1 for r in allroh if r[0] == 'brands'),
                              'alias_dateien_zusammengelegt': zusammengelegt, 'alias_mit_anderem_inhalt_behalten': verschieden}
    VERZEICHNIS.append(schreibe('fontawesome', 'Font Awesome Free', eintr, std_vb, std_wu, 'flaeche', dict(
        lizenz='CC BY 4.0 (Icons)', lizenzDatei='material/lizenzen/fontawesome.txt', quelle='https://fontawesome.com',
        urheber='Fonticons, Inc. (Font Awesome)', fassung=fassung,
        nennung='Icon: Font Awesome Free, CC BY 4.0',
        beleg='LICENSE.txt im npm-Paket @fortawesome/fontawesome-free@%s: «Creative Commons Attribution 4.0 International License and applies to all icons packaged as SVG»; Namensnennung Pflicht; Marken: «All brand icons are trademarks of their respective owners»' % fassung)))

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(os.path.dirname(VERZ), exist_ok=True)
    for f in (lucide, healthicons, tabler, phosphor, bootstrap, heroicons, material, fontawesome):
        print('baue', f.__name__, flush=True)
        f()
    with open(VERZ, 'w', encoding='utf-8') as f:
        f.write(json.dumps(VERZEICHNIS, ensure_ascii=False, indent=1))
    with open(P + '/material-bau/roh/icons_bericht_stat.json', 'w', encoding='utf-8') as f:
        json.dump({'stat': {k: dict(v) for k, v in STAT.items()}, 'bericht': BERICHT}, f, ensure_ascii=False, indent=1)
    print('fertig;', sum(v['anzahl'] for v in VERZEICHNIS), 'Icons')
