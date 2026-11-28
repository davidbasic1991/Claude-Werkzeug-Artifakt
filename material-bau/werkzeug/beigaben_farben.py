# Baut P/material/farben.json und P/material/lizenzen/farben-*.txt aus den Downloads. Aufruf: python3 -I beigaben_farben.py
import json, re, math, os, shutil, sys
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
R = P + '/material-bau/roh/beigaben'
OUT = P + '/material'
LIZ = OUT + '/lizenzen'
os.makedirs(LIZ, exist_ok=True)
GEPRUEFT = '2026-11-28'

# ---------- oklch -> sRGB ----------
def lin2srgb(c):
    c = max(0.0, min(1.0, c))
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055
def oklab_lin(L, a, b):
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
def oklch_hex(L, C, H, mode='clip'):
    h = math.radians(H)
    def rgb(c):
        return oklab_lin(L, c * math.cos(h), c * math.sin(h))
    r = rgb(C)
    inn = all(-1e-4 <= v <= 1 + 1e-4 for v in r)
    if not inn and mode == 'kappe':   # Chroma verkleinern, bis im Gamut
        lo, hi = 0.0, C
        for _ in range(40):
            mid = (lo + hi) / 2
            if all(-1e-4 <= v <= 1 + 1e-4 for v in rgb(mid)): lo = mid
            else: hi = mid
        r = rgb(lo)
    return '#%02X%02X%02X' % tuple(int(round(lin2srgb(v) * 255)) for v in r)

def hexok(h): return re.fullmatch(r'#[0-9A-F]{6}', h) is not None
def up(h):
    h = h.strip().upper()
    if re.fullmatch(r'#[0-9A-F]{3}', h): h = '#' + ''.join(c * 2 for c in h[1:])
    return h

pal = []

# ---------- FaBe Basix ----------
pal.append(dict(id='fabe-basix', name='FaBe Basix', quelle='Design-System-Artefakt «FaBe Basix» (eigenes Material)',
  lizenz='eigenes Material', lizenzDatei='material/lizenzen/farben-fabe-basix.txt', nennung=None,
  beleg='Töne von David Basic übergeben (28.11.2026); Abgleich mit project/tokens.json im Artefakt «FaBe Basix»',
  geprueft=GEPRUEFT, zweck='Die Hausfarben der Basix-Vorlage: Brauntöne, Gold, Sand und Weiss für Dossiers und Folien.',
  gruppen=[dict(name='Basix', farben=[dict(name=n, hex=h) for n, h in [
    ('dunkelbraun', '#241812'), ('braun', '#5B3A29'), ('mittelbraun', '#976B3F'), ('gold', '#C49A6C'),
    ('graubraun', '#8C7B6B'), ('sand', '#DCD0C2'), ('hell', '#F4EEE7'), ('weiss', '#FFFFFF')]])]))

# ---------- Open Color ----------
DE_OC = dict(gray='Grau', red='Rot', pink='Rosa', grape='Traube', violet='Violett', indigo='Indigo', blue='Blau',
             cyan='Cyan', teal='Blaugrün', green='Grün', lime='Limette', yellow='Gelb', orange='Orange')
oc = json.load(open(R + '/x-open/package/open-color.json'))
g = []
for k, v in oc.items():
    if isinstance(v, str): continue
    g.append(dict(name=DE_OC[k], farben=[dict(name='%s %d' % (k, i), hex=up(h)) for i, h in enumerate(v)]))
g.append(dict(name='Schwarz und Weiss', farben=[dict(name='white', hex=up(oc['white'])), dict(name='black', hex=up(oc['black']))]))
pal.append(dict(id='open-color', name='Open Color', quelle='https://yeun.github.io/open-color/ (npm open-color 1.9.1)',
  lizenz='MIT', lizenzDatei='material/lizenzen/farben-open-color.txt', nennung=None,
  beleg='LICENSE im npm-Paket open-color@1.9.1 (Copyright (c) 2016 heeyeun); Werte aus open-color.json',
  geprueft=GEPRUEFT, zweck='13 abgestimmte Farbfamilien mit je 10 Stufen: für Oberflächen, Diagramme und Markierungen.', gruppen=g))

# ---------- Radix ----------
DE_RX = dict(gray='Grau', mauve='Malve', slate='Schiefer', sage='Salbei', olive='Olive', sand='Sand', tomato='Tomate',
  red='Rot', ruby='Rubin', crimson='Karmesin', pink='Rosa', plum='Pflaume', purple='Purpur', violet='Violett',
  iris='Iris', indigo='Indigo', blue='Blau', cyan='Cyan', teal='Blaugrün', jade='Jade', green='Grün', grass='Gras',
  bronze='Bronze', gold='Gold', brown='Braun', orange='Orange', amber='Bernstein', yellow='Gelb', lime='Limette',
  mint='Minze', sky='Himmelblau')
ORDER_RX = ['gray','mauve','slate','sage','olive','sand','tomato','red','ruby','crimson','pink','plum','purple','violet',
  'iris','indigo','blue','cyan','teal','jade','green','grass','bronze','gold','brown','orange','amber','yellow','lime','mint','sky']
def radix(dark):
    gr = []
    for k in ORDER_RX:
        t = open('%s/x-radix/package/%s%s.css' % (R, k, '-dark' if dark else '')).read()
        # erster Block (sRGB), vor @supports (P3) und ohne -a-Alpha
        blk = t.split('@supports')[0]
        vals = re.findall(r'--%s-(\d+):\s*(#[0-9a-fA-F]{6});' % k, blk)
        assert len(vals) == 12, (k, len(vals))
        gr.append(dict(name=DE_RX[k], farben=[dict(name='%s %s' % (k, n), hex=up(h)) for n, h in vals]))
    return gr
rxbeleg = 'LICENSE im npm-Paket @radix-ui/colors@3.0.0 (Copyright (c) 2021 Radix); nur sRGB-Hexwerte, ohne Alpha und P3'
pal.append(dict(id='radix', name='Radix Colors (hell)', quelle='https://www.radix-ui.com/colors (npm @radix-ui/colors 3.0.0)',
  lizenz='MIT', lizenzDatei='material/lizenzen/farben-radix.txt', nennung=None, beleg=rxbeleg, geprueft=GEPRUEFT,
  zweck='31 Skalen mit je 12 Stufen mit festen Aufgaben (Hintergrund, Fläche, Rand, Text): für ruhige Oberflächen.', gruppen=radix(False)))
pal.append(dict(id='radix-dunkel', name='Radix Colors (dunkel)', quelle='https://www.radix-ui.com/colors (npm @radix-ui/colors 3.0.0)',
  lizenz='MIT', lizenzDatei='material/lizenzen/farben-radix-dunkel.txt', nennung=None, beleg=rxbeleg, geprueft=GEPRUEFT,
  zweck='Die dunklen Skalen von Radix für Folien und Oberflächen mit dunklem Grund.', gruppen=radix(True)))

# ---------- Tailwind ----------
DE_TW = dict(red='Rot', orange='Orange', amber='Bernstein', yellow='Gelb', lime='Limette', green='Grün', emerald='Smaragd',
  teal='Blaugrün', cyan='Cyan', sky='Himmelblau', blue='Blau', indigo='Indigo', violet='Violett', purple='Purpur',
  fuchsia='Fuchsia', pink='Rosa', rose='Rosé', slate='Schiefer', gray='Grau', zinc='Zink', neutral='Neutral',
  stone='Stein', mauve='Malve', olive='Olive', mist='Nebel', taupe='Taupe')
th = open(R + '/x-tw/package/theme.css').read()
fam = {}
for k, s, L, C, H in re.findall(r'--color-([a-z]+)-(\d+):\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+|none)\);', th):
    fam.setdefault(k, []).append((int(s), oklch_hex(float(L) / 100, float(C), 0.0 if H == 'none' else float(H))))
assert len(fam) == 26 - 0 or True
g = []
for k in DE_TW:
    assert k in fam, k
    g.append(dict(name=DE_TW[k], farben=[dict(name='%s %d' % (k, s), hex=h) for s, h in sorted(fam[k])]))
assert set(fam) == set(DE_TW), set(fam) ^ set(DE_TW)
g.append(dict(name='Schwarz und Weiss', farben=[dict(name='white', hex='#FFFFFF'), dict(name='black', hex='#000000')]))
pal.append(dict(id='tailwind', name='Tailwind Colors', quelle='https://tailwindcss.com/docs/colors (npm tailwindcss 4.3.5, theme.css)',
  lizenz='MIT', lizenzDatei='material/lizenzen/farben-tailwind.txt', nennung=None,
  beleg='LICENSE im npm-Paket tailwindcss@4.3.5 (Copyright (c) Tailwind Labs, Inc.); Werte stehen dort in oklch und sind von mir nach sRGB-Hex umgerechnet (Rechnung: Ottosson-Matrizen, Werte ausserhalb sRGB werden je Kanal auf 0..255 begrenzt, wie es Browser und die Tailwind-Dokumentation tun; Gegenprobe an 3 bekannten Werten im Bericht)',
  geprueft=GEPRUEFT, zweck='Die Standardfarben von Tailwind (26 Familien, 11 Stufen): breite, gut abgestufte Auswahl für Gestaltung.', gruppen=g))

# ---------- ColorBrewer ----------
BR = {'Spectral':'Spektral','RdYlGn':'Rot-Gelb-Grün','RdBu':'Rot-Blau','PiYG':'Rosa-Gelbgrün','PRGn':'Purpur-Grün','RdYlBu':'Rot-Gelb-Blau',
 'BrBG':'Braun-Blaugrün','RdGy':'Rot-Grau','PuOr':'Purpur-Orange','Set2':'Qualitativ Set 2','Accent':'Qualitativ Akzent','Set1':'Qualitativ Set 1',
 'Set3':'Qualitativ Set 3','Dark2':'Qualitativ Dunkel 2','Paired':'Qualitativ Paare','Pastel2':'Qualitativ Pastell 2','Pastel1':'Qualitativ Pastell 1',
 'OrRd':'Orange-Rot','PuBu':'Purpur-Blau','BuPu':'Blau-Purpur','Oranges':'Orange','BuGn':'Blau-Grün','YlOrBr':'Gelb-Orange-Braun','YlGn':'Gelb-Grün',
 'Reds':'Rot','RdPu':'Rot-Purpur','Greens':'Grün','YlGnBu':'Gelb-Grün-Blau','Purples':'Purpur','GnBu':'Grün-Blau','Greys':'Grau','YlOrRd':'Gelb-Orange-Rot',
 'PuRd':'Purpur-Rot','Blues':'Blau','PuBuGn':'Purpur-Blau-Grün'}
ART = {'seq': 'sequenziell', 'div': 'divergierend', 'qual': 'qualitativ'}
js = open(R + '/x-brewer/colorbrewer-master/colorbrewer_schemes.js').read()
body = js[js.index('var colorbrewer'):]
schemes = {}
for m in re.finditer(r"\n(\w+):\s+\{(.*?)'properties':\{'type':\s*'(\w+)'", body, re.S):
    name, inner, typ = m.groups()
    ns = {}
    for mm in re.finditer(r"(\d+):\s*\[(.*?)\]", inner):
        ns[int(mm.group(1))] = [tuple(map(int, c)) for c in re.findall(r"rgb\((\d+),(\d+),(\d+)\)", mm.group(2))]
    schemes[name] = (typ, ns)
assert len(schemes) == 35, len(schemes)
ordn = {'seq': 0, 'div': 1, 'qual': 2}
g = []
for name, (typ, ns) in sorted(schemes.items(), key=lambda kv: (ordn[kv[1][0]], kv[0])):
    n = max(ns)
    cols = ns[n]
    assert len(cols) == n
    gname = '%s (%s, %s, %d Stufen)' % (BR[name], name, ART[typ], n)
    g.append(dict(name=gname, farben=[dict(name='%s %d/%d' % (name, i + 1, n), hex='#%02X%02X%02X' % c) for i, c in enumerate(cols)]))
pal.append(dict(id='colorbrewer', name='ColorBrewer-Schemata', quelle='https://colorbrewer2.org/ (GitHub axismaps/colorbrewer, Commit 7d135fc, colorbrewer_schemes.js)',
  lizenz='Apache-2.0', lizenzDatei='material/lizenzen/farben-colorbrewer.txt',
  nennung='Diese Farbschemata enthalten Farbvorgaben von Cynthia Brewer (colorbrewer.org), © Cynthia Brewer, Mark Harrower und The Pennsylvania State University, Apache-2.0. «This product includes color specifications and designs developed by Cynthia Brewer (http://colorbrewer.org/).»',
  beleg='export/LICENSE.txt und LICENCE.txt im Repo axismaps/colorbrewer (Stand 7d135fc, 03.05.2021); Dankesformel aus Ziffer 2 dieser Lizenz und dem Kopf von colorbrewer_schemes.js; je Schema die grösste Stufenzahl',
  geprueft=GEPRUEFT, zweck='Karten- und Diagrammfarben für Daten: stufige (sequenzielle), zweiseitige (divergierende) und unterscheidende (qualitative) Schemata.', gruppen=g))

# ---------- Paul Tol ----------
tol = json.load(open(R + '/x-tol/tol_colors-2.2.0/src/tol_colors/colors.json'))['colorsets']
DE_T = dict(bright='Hell (bright)', high_contrast='Hoher Kontrast (high-contrast)', vibrant='Leuchtend (vibrant)', muted='Gedämpft (muted)',
  medium_contrast='Mittlerer Kontrast (medium-contrast)', light='Licht (light)', pale='Blass (pale)', dark='Dunkel (dark)')
DE_N = dict(blue='blau', red='rot', green='grün', yellow='gelb', cyan='cyan', purple='purpur', grey='grau', orange='orange', magenta='magenta',
  teal='blaugrün', rose='rosé', indigo='indigo', sand='sand', wine='wein', olive='olive', pale_grey='hellgrau', black='schwarz', white='weiss',
  light_blue='hellblau', dark_blue='dunkelblau', light_yellow='hellgelb', dark_yellow='dunkelgelb', light_red='hellrot', dark_red='dunkelrot',
  pink='rosa', light_cyan='hellcyan', mint='minze', pear='birne', pale_blue='blassblau', pale_red='blassrot', pale_green='blassgrün',
  pale_yellow='blassgelb', pale_cyan='blasscyan', dark_green='dunkelgrün', dark_cyan='dunkelcyan', dark_grey='dunkelgrau')
g = []
for k in ['bright', 'high_contrast', 'vibrant', 'muted', 'medium_contrast', 'light', 'pale', 'dark']:
    g.append(dict(name=DE_T[k], farben=[dict(name=DE_N[n], hex=up(h)) for n, h in tol[k].items()]))
pal.append(dict(id='paul-tol', name='Paul Tol', quelle='https://sronpersonalpages.nl/~pault/ (PyPI tol-colors 2.2.0, sdist, colors.json)',
  lizenz='BSD-3-Clause', lizenzDatei='material/lizenzen/farben-paul-tol.txt', nennung=None,
  beleg='LICENSE im sdist tol_colors-2.2.0 (Copyright (c) 2019, Paul Tol, Clément Haëck); Werte aus src/tol_colors/colors.json; die Klausel verlangt den Lizenztext bei Weitergabe (liegt bei), nicht eine Namensnennung im Werk',
  geprueft=GEPRUEFT, zweck='Farbenblind-taugliche Farbsätze für Diagramme: Linien und Flächen bleiben unterscheidbar.', gruppen=g))

# ---------- Okabe-Ito ----------
oi = [('schwarz (black)', (0,0,0)), ('orange', (230,159,0)), ('himmelblau (sky blue)', (86,180,233)), ('bläulich grün (bluish green)', (0,158,115)),
      ('gelb (yellow)', (240,228,66)), ('blau (blue)', (0,114,178)), ('zinnober (vermillion)', (213,94,0)), ('rötlich purpur (reddish purple)', (204,121,167))]
pal.append(dict(id='okabe-ito', name='Okabe-Ito', quelle='https://jfly.uni-koeln.de/color/ (Abbildung «Colorblind barrier-free color pallet», RGB 0-255)',
  lizenz='keine ausdrückliche Lizenz; Farbwerte, Nutzung für Unterricht mit Quellenangabe erbeten',
  lizenzDatei='material/lizenzen/farben-okabe-ito.txt',
  nennung='Farbpalette: Masataka Okabe und Kei Ito, Color Universal Design (CUD), jfly.uni-koeln.de/color',
  beleg='Seite jfly.uni-koeln.de/color gelesen am 28.11.2026: «Please feel free to use these items for your classes and seminars» mit Bitte, Okabe und Ito zu nennen; RGB-Werte der Abbildung pallete.jpg abgelesen',
  geprueft=GEPRUEFT, zweck='Acht Farben, die für Menschen mit und ohne Farbsehschwäche unterscheidbar sind: für Diagramme und Markierungen.',
  gruppen=[dict(name='Okabe-Ito', farben=[dict(name=n, hex='#%02X%02X%02X' % c) for n, c in oi])]))

# ---------- Prüfen ----------
ids = set()
tot = 0
for p in pal:
    assert p['id'] not in ids; ids.add(p['id'])
    for gr in p['gruppen']:
        seen = set()
        for f in gr['farben']:
            assert hexok(f['hex']), (p['id'], f)
            assert f['name'] not in seen, (p['id'], gr['name'], f['name']); seen.add(f['name'])
            tot += 1
json.dump(dict(v=1, paletten=pal), open(OUT + '/farben.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# ---------- Lizenztexte ----------
def lic(id_, kopf, quelle_datei):
    t = open(quelle_datei, encoding='utf-8').read() if quelle_datei else ''
    open('%s/farben-%s.txt' % (LIZ, id_), 'w', encoding='utf-8').write(kopf + '\n\n' + t)
lic('open-color', 'Open Color 1.9.1 (npm open-color). Lizenz MIT. Quelle: LICENSE im npm-Paket.', R + '/x-open/package/LICENSE')
lic('radix', 'Radix Colors 3.0.0 (npm @radix-ui/colors), helle Skalen. Lizenz MIT. Quelle: LICENSE im npm-Paket.', R + '/x-radix/package/LICENSE')
lic('radix-dunkel', 'Radix Colors 3.0.0 (npm @radix-ui/colors), dunkle Skalen. Lizenz MIT. Quelle: LICENSE im npm-Paket.', R + '/x-radix/package/LICENSE')
lic('tailwind', 'Tailwind CSS 4.3.5 (npm tailwindcss), Standardfarben. Lizenz MIT. Quelle: LICENSE im npm-Paket. Die Hexwerte wurden aus den oklch-Angaben in theme.css umgerechnet.', R + '/x-tw/package/LICENSE')
lic('paul-tol', 'Paul Tol, Farbsätze bright, high-contrast, vibrant, muted, medium-contrast, light, pale, dark. Gepackt als tol-colors 2.2.0 (PyPI). Lizenz BSD-3-Clause. Quelle: LICENSE im sdist.', R + '/x-tol/tol_colors-2.2.0/LICENSE')
bl = open(R + '/x-brewer/colorbrewer-master/export/LICENSE.txt', encoding='utf-8').read()
open(LIZ + '/farben-colorbrewer.txt', 'w', encoding='utf-8').write(
  'ColorBrewer-Farbschemata (Cynthia Brewer, Mark Harrower, The Pennsylvania State University). Quelle: GitHub axismaps/colorbrewer, Commit 7d135fc.\n'
  'Pflichtangabe: «This product includes color specifications and designs developed by Cynthia Brewer (http://colorbrewer.org/).»\n'
  'Der Name «ColorBrewer» darf nicht zur Werbung für abgeleitete Produkte benutzt werden und nicht im Namen eines abgeleiteten Produkts stehen (Ziffern 4 und 5). Hier ist er nur Quellenangabe.\n\n'
  '--- export/LICENSE.txt ---\n' + bl + '\n--- LICENCE.txt (Apache License 2.0, Volltext) ---\n' + open(R + '/x-brewer/colorbrewer-master/LICENCE.txt', encoding='utf-8').read())
open(LIZ + '/farben-okabe-ito.txt', 'w', encoding='utf-8').write(
  'Okabe-Ito-Palette (Masataka Okabe, Kei Ito). Quelle: https://jfly.uni-koeln.de/color/ , gelesen am 28.11.2026.\n'
  'Es gibt keine ausdrückliche Lizenz. Auf der Seite steht: «Please feel free to use these items for your classes and seminars. (Please don\'t forget, however, to mention Masataka Okabe and Kei Ito for reference.)»\n'
  'Die acht Farbwerte (RGB 0-255, aus der Abbildung der Seite): schwarz 0,0,0; orange 230,159,0; himmelblau 86,180,233; bläulich grün 0,158,115; gelb 240,228,66; blau 0,114,178; zinnober 213,94,0; rötlich purpur 204,121,167.\n'
  'Einzelne Farbwerte sind Fakten. Die Palette wird mit der Quellenangabe «Okabe und Ito, jfly.uni-koeln.de/color» eingebaut. Das ist keine Rechtsberatung.\n')
open(LIZ + '/farben-fabe-basix.txt', 'w', encoding='utf-8').write(
  'FaBe Basix: Farbtöne aus dem Design-System-Artefakt «FaBe Basix». Eigenes Material von David Basic; keine fremde Lizenz.\n'
  'dunkelbraun #241812, braun #5B3A29, mittelbraun #976B3F, gold #C49A6C, graubraun #8C7B6B, sand #DCD0C2, hell #F4EEE7, weiss #FFFFFF.\n')
print('Paletten', len(pal), 'Farben', tot)
for p in pal: print(p['id'], len(p['gruppen']), sum(len(x['farben']) for x in p['gruppen']))
print(os.path.getsize(OUT + '/farben.json'))
# Gegenprobe Tailwind
for k, s, soll in [('red', 500, '#FB2C36'), ('blue', 500, '#2B7FFF'), ('slate', 900, '#0F172B'), ('gray', 500, '#6A7282'), ('emerald', 500, '#00BC7D')]:
    ist = dict(fam[k])[s]; print('TW', k, s, ist, 'erwartet', soll, 'OK' if ist == soll else 'ABW')
