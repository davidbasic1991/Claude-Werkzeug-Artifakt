#!/usr/bin/env python3
# Pfad-Lesen und korrektes Runden fuer SVG (nur Standardbibliothek). Wird von icons_bauen.py und icons_reparatur_pruefen.py benutzt.
# Grammatik: SVG 1.1 Pfaddaten. Bei A/a sind Argument 4 und 5 Flags aus genau einem Zeichen 0 oder 1 (auch ohne Trennzeichen).
import re

ZAHL = re.compile(r'[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?')
TRENN = ' ,\t\r\n\f'
ANZ = {'m': 2, 'l': 2, 'h': 1, 'v': 1, 'c': 6, 's': 4, 'q': 4, 't': 2, 'a': 7}


class PfadFehler(ValueError):
    pass


def zerlege(d):
    """Zerlegt Pfaddaten in [(befehl, [argumenttokens als Text]), ...]. Ein Eintrag je Befehlsbuchstabe;
    implizite Wiederholungen bleiben im selben Eintrag (Argumentzahl ein Vielfaches des Satzes).
    Flags kommen als Text '0' oder '1'. Wirft PfadFehler bei ungueltiger Grammatik."""
    i, n = 0, len(d)
    out = []

    def ws():
        nonlocal i
        while i < n and d[i] in TRENN:
            i += 1

    ws()
    if i >= n:
        return out
    while i < n:
        ws()
        if i >= n:
            break
        c = d[i]
        if not c.isalpha():
            raise PfadFehler('Befehl erwartet bei %d: %r' % (i, d[i:i + 10]))
        lc = c.lower()
        if lc not in ANZ and lc != 'z':
            raise PfadFehler('unbekannter Befehl ' + c)
        i += 1
        args = []
        if lc == 'z':
            out.append((c, args))
            continue
        k = ANZ[lc]
        if not out and lc != 'm':
            raise PfadFehler('Pfad beginnt nicht mit M')
        saetze = 0
        while True:
            ws()
            if i >= n or d[i].isalpha():
                break
            for j in range(k):
                ws()
                if lc == 'a' and j in (3, 4):
                    if i < n and d[i] in '01':
                        args.append(d[i])
                        i += 1
                    else:
                        raise PfadFehler('Flag erwartet bei %d: %r' % (i, d[i:i + 10]))
                else:
                    m = ZAHL.match(d, i)
                    if not m:
                        raise PfadFehler('Zahl erwartet bei %d: %r (Befehl %s)' % (i, d[i:i + 10], c))
                    args.append(m.group(0))
                    i = m.end()
            saetze += 1
            # Komma zwischen Saetzen ist erlaubt, wird von ws() geschluckt
        if saetze == 0:
            raise PfadFehler('Befehl %s ohne Argumente' % c)
        out.append((c, args))
    return out


def runde_text(tok, stellen=2):
    """Rundet eine Zahl, die mehr als `stellen` Nachkommastellen hat (oder einen Exponenten); sonst unveraendert.
    Eine auf 0 gerundete Zahl bleibt '0' (nie leer, nie '-0')."""
    m = re.fullmatch(r'[-+]?(\d*)\.?(\d*)(?:[eE]([-+]?\d+))?', tok)
    nach = m.group(2) if '.' in tok.split('e')[0].split('E')[0] else ''
    if m.group(3) is None and len(nach) <= stellen:
        return tok
    v = round(float(tok), stellen)
    t = ('%.' + str(stellen) + 'f') % v
    if '.' in t:
        t = t.rstrip('0').rstrip('.')
    if t in ('-0', '', '-'):
        t = '0'
    return t


def setze_zusammen(teile):
    """[(befehl, [args])] -> Text. Jeder Befehlsbuchstabe wird wiederholt geschrieben, Argumente nur durch Leerzeichen
    getrennt, ausser vor einem Minuszeichen (eindeutig). Flags stehen immer mit Leerzeichen getrennt."""
    out = []
    for c, args in teile:
        out.append(c)
        prev = None
        for a in args:
            if prev is not None and not a.startswith('-'):
                out.append(' ')
            out.append(a)
            prev = a
    return ''.join(out)


def runde_pfad(d, stellen=2):
    teile = zerlege(d)
    neu = []
    for c, args in teile:
        lc = c.lower()
        na = []
        for idx, a in enumerate(args):
            if lc == 'a' and idx % 7 in (3, 4):
                na.append(a)           # Flag unveraendert
            else:
                na.append(runde_text(a, stellen))
        neu.append((c, na))
    # Flags nach Flag/Zahl: setze_zusammen laesst Leerzeichen zwischen allen Nicht-Minus-Argumenten, also auch zwischen Flags
    return setze_zusammen(neu)


def runde_allgemein(wert, stellen=2):
    """Fuer Attribute ausser d: Zahlen im Text einzeln runden (Zahlengrammatik), Rest unveraendert."""
    out = []
    pos = 0
    for m in ZAHL.finditer(wert):
        out.append(wert[pos:m.start()])
        neu = runde_text(m.group(0), stellen)
        out.append(neu)
        pos = m.end()
        if neu != m.group(0) and pos < len(wert) and (wert[pos] == '.' or wert[pos].isdigit()):
            out.append(' ')
    out.append(wert[pos:])
    return ''.join(out)


ATTR_SKIP = set(['id', 'class', 'fill', 'stroke', 'clip-path', 'mask', 'filter', 'href', 'xlink:href', 'font-family',
                 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule', 'xmlns'])
ATTR_RE = re.compile(r'(\s)([\w:.-]+)="([^"]*)"')


def runde_attribute(text, stellen=2):
    """Rundet in allen Attributen eines SVG-Teilstuecks; d wird als Pfad zerlegt, die uebrigen Attribute
    (ausser Farb-/ID-/Verweis-Attribute) zahlenweise. Wirft PfadFehler bei ungueltigem d."""
    def ers(m):
        name, wert = m.group(2), m.group(3)
        if name == 'd':
            return '%s%s="%s"' % (m.group(1), name, runde_pfad(wert, stellen))
        if name in ATTR_SKIP:
            return m.group(0)
        return '%s%s="%s"' % (m.group(1), name, runde_allgemein(wert, stellen))
    return ATTR_RE.sub(ers, text)
