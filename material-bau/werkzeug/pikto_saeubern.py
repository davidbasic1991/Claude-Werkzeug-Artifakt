"""Stufe 1: Quellen lesen, SVG saeubern, je Paket eine Zwischendatei roh/<paket>/zwischen.json schreiben.
Aufruf: python3 -I pikto_saeubern.py <paket|alle>
Liest nur Daten (SVG, JSON, CSV). Fuehrt keinen heruntergeladenen Code aus."""
import sys, os, re, csv, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_lib as L

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
R = P + '/material-bau/roh'
MB = R + '/mulberry/x/mulberry-symbols-master'
OM = R + '/openmoji/x/package'
EB = R + '/emojibase/x/package'
FL = R + '/fluent/x/fluentui-emoji-main'
TW = R + '/twemoji/x/twemoji-main'
NT = R + '/noto/x/noto-emoji-main'

B36 = '0123456789abcdefghijklmnopqrstuvwxyz'


def b36(n):
    s = ''
    while True:
        s = B36[n % 36] + s
        n //= 36
        if n == 0:
            return s


# ---------------------------------------------------------------- Mulberry
MB_HAUPT = [
    ('Animal', 'Tiere'), ('Plants', 'Pflanzen'), ('Food', 'Essen und Trinken'), ('Drink', 'Essen und Trinken'),
    ('Clothes', 'Kleidung'), ('Building', 'Gebäude und Wohnen'), ('Electrical', 'Elektro und Computer'),
    ('Computer', 'Elektro und Computer'), ('People', 'Menschen'), ('Healthcare', 'Gesundheit und Körper'),
    ('Leisure', 'Freizeit, Sport und Musik'), ('Sport', 'Freizeit, Sport und Musik'), ('Music', 'Freizeit, Sport und Musik'),
    ('Transport', 'Verkehr und Reisen'), ('Holiday', 'Verkehr und Reisen'), ('Work and School', 'Arbeit und Schule'),
    ('Tools', 'Werkzeuge'), ('Art', 'Kunst und Farben'), ('Celebration', 'Feste und Religion'), ('Religion', 'Feste und Religion'),
    ('Communication', 'Kommunikation'), ('Country', 'Länder'), ('Descriptive', 'Beschreibungen'), ('Verb', 'Tätigkeiten'),
    ('Number', 'Zahlen, Buchstaben, Fragen'), ('Alphabet', 'Zahlen, Buchstaben, Fragen'), ('Question', 'Zahlen, Buchstaben, Fragen'),
    ('Environment', 'Natur und Wissenschaft'), ('Science', 'Natur und Wissenschaft'),
    ('Military', 'Gesellschaft und Geld'), ('Politics', 'Gesellschaft und Geld'), ('Money', 'Gesellschaft und Geld'),
]
MB_SUB = {
    'Alphabet': 'Alphabet', 'Animal Activity Feeding': 'Tiere Fressen', 'Animal Activity Grooming': 'Tiere Pflege',
    'Animal Activity Misc': 'Tiere Verhalten', 'Animal Birds': 'Vögel', 'Animal Crustacean and Molluscs': 'Krebstiere und Weichtiere',
    'Animal Features': 'Tiermerkmale', 'Animal Fish and Marine mammals': 'Fische und Meeressäuger', 'Animal Habitat': 'Lebensraum der Tiere',
    'Animal Mammal': 'Säugetiere', 'Animal Other Invertebrates': 'Wirbellose Tiere', 'Animal Reptiles and Amphibians': 'Reptilien und Amphibien',
    'Animal Spiders and Insects': 'Spinnen und Insekten', 'Art Colour': 'Farben', 'Art Making': 'Basteln und Gestalten',
    'Building Contents': 'Inhalt von Gebäuden', 'Building Equipment and devices': 'Ausstattung und Geräte', 'Building Furniture': 'Möbel',
    'Building Garden and farm': 'Garten und Bauernhof', 'Building Household tasks': 'Haushaltsarbeiten', 'Building Office and factory': 'Büro und Fabrik',
    'Building Public': 'Öffentliche Gebäude', 'Building Residential': 'Wohngebäude', 'Building School': 'Schulgebäude',
    'Building Shop': 'Geschäfte', 'Building Structure': 'Bauteile', 'Celebration Event': 'Anlässe', 'Celebration Item': 'Festgegenstände',
    'Clothes Accessories': 'Accessoires', 'Clothes General': 'Kleidung allgemein', 'Clothes Jewellery': 'Schmuck', 'Clothes Sport': 'Sportkleidung',
    'Communication Aid': 'Kommunikationshilfen', 'Communication Conversation': 'Gespräch', 'Communication Signs': 'Zeichen und Schilder',
    'Computer Icon': 'Computersymbole', 'Country Flags': 'Flaggen', 'Country Maps': 'Landkarten', 'Descriptive Direction': 'Richtungen',
    'Descriptive Position': 'Positionen', 'Descriptive Quantity': 'Mengen', 'Descriptive Shape': 'Formen', 'Descriptive State': 'Zustände',
    'Descriptive Time': 'Zeit', 'Drink Actions': 'Trinken Tätigkeiten', 'Drink Containers and measures': 'Gefässe und Masse',
    'Drink Description': 'Getränke beschreiben', 'Drink Type': 'Getränkesorten', 'Electrical Computer': 'Computer',
    'Electrical General': 'Elektrogeräte', 'Electrical Media': 'Medien', 'Electrical Phone': 'Telefon', 'Electrical TV': 'Fernsehen',
    'Environment Weather': 'Wetter', 'Food Breads and baking': 'Brot und Backen', 'Food Dairy': 'Milchprodukte', 'Food Diet': 'Ernährung',
    'Food Eggs': 'Eier', 'Food Feeding and eating': 'Essen und Füttern', 'Food Festival': 'Festessen', 'Food Fish and seafood': 'Fisch und Meeresfrüchte',
    'Food Fruit': 'Früchte', 'Food Ingredients': 'Zutaten', 'Food Kitchen actions': 'Küchentätigkeiten', 'Food Kitchen items': 'Küchengeräte',
    'Food Meals and snacks': 'Mahlzeiten und Snacks', 'Food Meat': 'Fleisch', 'Food Nuts': 'Nüsse', 'Food Pastas and rice': 'Pasta und Reis',
    'Food Poultry': 'Geflügel', 'Food Sweets and desserts': 'Süsses und Desserts', 'Food Vegetables and salad': 'Gemüse und Salat',
    'Food Vegetables and salads': 'Gemüse und Salat', 'Healthcare Body parts': 'Körperteile', 'Healthcare Grooming activities': 'Körperpflege Tätigkeiten',
    'Healthcare Grooming items': 'Körperpflege Gegenstände', 'Healthcare Medical conditions': 'Krankheiten und Beschwerden',
    'Healthcare Medical items': 'Medizinische Gegenstände', 'Holiday and travel': 'Ferien und Reisen', 'Leisure Games': 'Spiele',
    'Leisure General': 'Freizeit', 'Leisure Playground': 'Spielplatz', 'Leisure Toys': 'Spielzeug', 'Military': 'Militär', 'Money': 'Geld',
    'Music Instrument': 'Musikinstrumente', 'Number': 'Zahlen', 'Number Activity': 'Rechnen', 'People Actions': 'Handlungen',
    'People Descriptive': 'Personen beschreiben', 'People Feelings': 'Gefühle', 'People Profession': 'Berufe', 'People Relationship': 'Beziehungen',
    'Plants and Trees': 'Pflanzen und Bäume', 'Politics': 'Politik', 'Question': 'Fragen', 'Religion Festival': 'Religiöse Feste',
    'Religion General': 'Religion', 'Religion Person': 'Religiöse Personen', 'Science': 'Naturwissenschaft', 'Science Astronomy': 'Astronomie',
    'Science Eco': 'Umwelt', 'Sport': 'Sport', 'Sport Accessories': 'Sportzubehör', 'Tools Actions': 'Werkzeug Tätigkeiten',
    'Tools Garden': 'Gartenwerkzeuge', 'Tools Workshop': 'Werkstattwerkzeuge', 'Transport Air': 'Luftverkehr', 'Transport Rail': 'Schienenverkehr',
    'Transport Road': 'Strassenverkehr', 'Transport Space': 'Raumfahrt', 'Transport Water': 'Wasserverkehr', 'Verb': 'Verben',
    'Work and School Education': 'Bildung', 'Work and School Stationery': 'Schreibwaren', 'Work and School Subjects': 'Schulfächer',
    'Work and School Timetable': 'Stundenplan',
}


def mb_haupt(cat):
    for pre, de in MB_HAUPT:
        if cat == pre or cat.startswith(pre + ' '):
            return de
    raise ValueError('Kategorie ohne Zuordnung: ' + cat)


def mulberry(nd):
    rows = list(csv.DictReader(open(MB + '/scripts/data/symbol-info.csv', encoding='utf-8')))
    out = []
    fehler = []
    for i, r in enumerate(rows):
        sym = r['symbol-en']
        pfad = '%s/EN/%s.svg' % (MB, sym)
        name = sym.replace('_,_', ', ').replace('_', ' ')
        cat = r['category-en']
        if cat not in MB_SUB:
            raise ValueError('Unterkategorie fehlt: ' + cat)
        k = mb_haupt(cat)
        w = ' '.join(x for x in [name, r['tags'], cat, MB_SUB[cat], k, r['grammar']] if x).lower()
        w = ' '.join(dict.fromkeys(w.replace(',', ' ').split()))
        try:
            S = L.Saeuberer(nd, 'mb' + b36(i) + '_')
            s, vb, ra = S.saeubern(open(pfad, encoding='utf-8').read())
        except Exception as e:
            fehler.append((sym, str(e)))
            continue
        out.append(dict(id=sym, n=name, w=w, k=k, s=s, vb=vb, ra=ra))
    return out, fehler


# ---------------------------------------------------------------- Emoji-Daten
def norm(hexs):
    teile = ['%x' % int(t, 16) for t in re.split(r'[-_ ]', hexs.lower()) if t and t != 'fe0f']
    return '-'.join(teile)


def emojibase():
    de = json.load(open(EB + '/de/data.json', encoding='utf-8'))
    en = json.load(open(EB + '/en/data.json', encoding='utf-8'))
    msg = json.load(open(EB + '/de/messages.json', encoding='utf-8'))
    gr = {g['order']: g['message'] for g in msg['groups']}
    sg = {g['order']: g['message'] for g in msg['subgroups']}
    enmap = {}

    def flach(lst):
        for e in lst:
            yield e
            for s in e.get('skins', []):
                yield s
    for e in flach(en):
        enmap[norm(e['hexcode'])] = e
    daten = {}
    for e in flach(de):
        key = norm(e['hexcode'])
        if key in daten:
            continue
        g = e.get('group')
        x = enmap.get(key, {})
        daten[key] = dict(label=e['label'], tags=e.get('tags', []), emoji=e.get('emoji', ''), group=gr.get(g, 'Komponenten'),
                          sub=sg.get(e.get('subgroup'), ''), en=x.get('label', ''), entags=x.get('tags', []),
                          order=e.get('order', 99999), skin=('tone' in e))
    return daten


def emoji_w(d, extra=''):
    teile = [d['label']] + d['tags'][:10] + [d['sub'], d['en']] + d['entags'][:6] + [d['emoji'], extra]
    seen = []
    for t in teile:
        t = t.strip().lower()
        if t and t not in seen:
            seen.append(t)
    return ' '.join(seen)


TONE = set('1f3fb 1f3fc 1f3fd 1f3fe 1f3ff'.split())


def hat_ton(key):
    return any(t in TONE for t in key.split('-')) and key not in TONE


def openmoji(nd, daten):
    om = json.load(open(OM + '/data/openmoji.json', encoding='utf-8'))
    ommap = {}
    for e in om:
        ommap[norm(e['hexcode'])] = e
    dirp = OM + '/color/svg'
    files = sorted(os.listdir(dirp))
    out = []
    fehler = []
    ohne_de = 0
    for i, f in enumerate(files):
        if not f.endswith('.svg'):
            continue
        hexs = f[:-4]
        key = norm(hexs)
        d = daten.get(key)
        m = ommap.get(key, {})
        ton = hat_ton(key)
        if d:
            n = d['label']
            k = d['group']
            w = emoji_w(d, (m.get('openmoji_tags') or '').replace(',', ' '))
        else:
            ohne_de += 1
            n = m.get('annotation') or hexs
            g = m.get('group', '')
            k = {'extras-openmoji': 'OpenMoji-Extras', 'extras-unicode': 'Unicode-Zusatz'}.get(g, 'Sonstiges')
            w = ' '.join(x for x in [n, m.get('tags', '').replace(',', ' '), m.get('openmoji_tags', '').replace(',', ' '), m.get('subgroups', '')] if x).lower()
        try:
            S = L.Saeuberer(nd, 'om' + b36(i) + '_')
            s, vb, ra = S.saeubern(open(os.path.join(dirp, f), encoding='utf-8').read())
        except Exception as e:
            fehler.append((f, str(e)))
            continue
        out.append(dict(id=key, n=n, w=w, k=k, s=s, vb=vb, ra=ra, ton=ton, de=bool(d)))
    return out, fehler, ohne_de


def fluent(nd, daten):
    base = FL + '/assets'
    tonmap = {'Default': 0, 'Light': 1, 'Medium-Light': 2, 'Medium': 3, 'Medium-Dark': 4, 'Dark': 5}
    out = []
    fehler = []
    ohne_de = 0
    i = 0
    for name in sorted(os.listdir(base)):
        dp = os.path.join(base, name)
        meta = json.load(open(dp + '/metadata.json', encoding='utf-8'))
        sk = meta.get('unicodeSkintones') or []
        flat = [(None, dp + '/Flat')] if os.path.isdir(dp + '/Flat') else [(t, dp + '/' + t + '/Flat') for t in tonmap if os.path.isdir(dp + '/' + t + '/Flat')]
        for ton, fp in flat:
            svgs = [x for x in os.listdir(fp) if x.endswith('.svg')]
            if len(svgs) != 1:
                fehler.append((fp, 'svgs=%d' % len(svgs)))
                continue
            if ton is None or ton == 'Default':
                code = meta['unicode']
            else:
                idx = tonmap[ton]
                if len(sk) == 6:
                    code = sk[idx]
                else:
                    fehler.append((fp, 'Hauttoene=%d' % len(sk)))
                    continue
            key = norm(code)
            d = daten.get(key)
            istton = ton not in (None, 'Default')
            if d:
                n = d['label']
                k = d['group']
                w = emoji_w(d, ' '.join(meta.get('keywords', [])))
            else:
                ohne_de += 1
                n = meta.get('cldr', name) + (' (%s)' % ton if istton else '')
                k = 'Sonstiges'
                w = ' '.join([meta.get('cldr', ''), ' '.join(meta.get('keywords', [])), meta.get('glyph', '')]).lower()
            i += 1
            try:
                S = L.Saeuberer(nd, 'fl' + b36(i) + '_')
                s, vb, ra = S.saeubern(open(os.path.join(fp, svgs[0]), encoding='utf-8').read())
            except Exception as e:
                fehler.append((fp, str(e)))
                continue
            out.append(dict(id=key, n=n, w=w, k=k, s=s, vb=vb, ra=ra, ton=istton, de=bool(d)))
    return out, fehler, ohne_de


def datei_paket(nd, daten, verz, pre, kurz, muster):
    out = []
    fehler = []
    ohne_de = 0
    for i, f in enumerate(sorted(os.listdir(verz))):
        m = re.fullmatch(muster, f)
        if not m:
            continue
        key = norm(m.group(1))
        d = daten.get(key)
        ton = hat_ton(key)
        if d:
            n, k, w = d['label'], d['group'], emoji_w(d)
        else:
            ohne_de += 1
            n, k, w = key, 'Sonstiges', key
        try:
            S = L.Saeuberer(nd, kurz + b36(i) + '_')
            s, vb, ra = S.saeubern(open(os.path.join(verz, f), encoding='utf-8').read())
        except Exception as e:
            fehler.append((f, str(e)))
            continue
        out.append(dict(id=key, n=n, w=w, k=k, s=s, vb=vb, ra=ra, ton=ton, de=bool(d)))
    return out, fehler, ohne_de


def eintrag_endgueltig(e):
    """Wurzelattribute (z. B. fill=none) in eine Gruppe packen, damit jeder Eintrag fuer sich stimmt."""
    ra = e.pop('ra', {})
    s = e['s']
    if ra:
        attrs = ''.join(' %s="%s"' % (k, L.esc_attr(v)) for k, v in ra.items())
        s = '<g%s>%s</g>' % (attrs, s)
    e['s'] = s
    return e


if __name__ == '__main__':
    pak = sys.argv[1]
    NDS = dict(mulberry=0, openmoji=1, fluent=2, twemoji=2, noto=1)
    if len(sys.argv) > 2:
        NDS[pak] = int(sys.argv[2])
    nd = NDS[pak]
    ohne = None
    if pak == 'mulberry':
        out, fehler = mulberry(nd)
    else:
        daten = emojibase()
        if pak == 'openmoji':
            out, fehler, ohne = openmoji(nd, daten)
        elif pak == 'fluent':
            out, fehler, ohne = fluent(nd, daten)
        elif pak == 'twemoji':
            out, fehler, ohne = datei_paket(nd, daten, TW + '/assets/svg', 'tw', 'tw', r'([0-9a-f-]+)\.svg')
        elif pak == 'noto':
            out, fehler, ohne = datei_paket(nd, daten, NT + '/2D/svg', 'nt', 'nt', r'emoji_u([0-9a-f_]+)\.svg')
    for e in out:
        eintrag_endgueltig(e)
    ziel = R + '/%s/zwischen.json' % pak
    json.dump(dict(paket=pak, nd=nd, eintraege=out, fehler=fehler, ohne_de=ohne, zaehler=dict(L.ZAEHLER)), open(ziel, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    tot = sum(len(e['s']) for e in out)
    ton = sum(1 for e in out if e.get('ton'))
    print(pak, 'nd', nd, 'Eintraege', len(out), 'Fehler', len(fehler), 'ohne deutsche Daten', ohne, 'SVG-Zeichen', tot, 'davon Hautton-Eintraege', ton,
          'Bytes Hautton', sum(len(e['s']) for e in out if e.get('ton')))
    print(fehler[:5])
    print(dict(L.ZAEHLER))
