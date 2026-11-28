#!/usr/bin/env python3
"""Erzeugt die gemeinsame Änderungsliste aus den Einträgen von A und B.

Aufruf:  python3 -I werkzeuge/aenderungsliste.py A.md B.md ZIELORDNER

Schreibt in ZIELORDNER: AENDERUNGSLISTE.md, aenderungsliste.html, bilder/.
Nur Standardbibliothek.
"""
import html
import json
import os
import re
import shutil
import sys

FELDER = ["Was du merkst", "Wo ansehen", "Vorher / nachher", "Herkunft",
          "Hängt ab von", "Risiko", "Stand", "Dateien", "Commits", "STRITTIG"]
ARTEN = ["NEU", "GEÄNDERT", "ENTFERNT", "BEHOBEN", "STUFE 1 VON N", "NICHT GEBAUT"]
KOPF = re.compile(r"^###\s+([A-Za-z]+)(\d+)\s+·\s+(.+?)\s+·\s+(.*?)\s*$")
FELD = re.compile(r"^(" + "|".join(re.escape(f) for f in FELDER) + r"):\s*(.*)$")
BILD = re.compile(r"(?:bilder/)?([\w.\-]+\.(?:png|jpe?g|gif|webp|svg))", re.I)
NUMMER = re.compile(r"\b([A-Z]\d+)\b")


def lese(pfad):
    """Gibt Liste von Einträgen zurück; jeder: dict mit Kopf, Felder, roh."""
    try:
        with open(pfad, encoding="utf-8") as f:
            zeilen = f.read().split("\n")
    except OSError as e:
        sys.exit("Datei nicht lesbar: %s (%s)" % (pfad, e))
    eintraege, akt = [], None
    for z in zeilen:
        if z.startswith("### "):
            m = KOPF.match(z)
            if not m:
                sys.stderr.write("Warnung: Überschrift nicht erkannt: %s\n" % z)
                akt = None
                continue
            akt = {"buchstabe": m.group(1).upper(), "zahl": int(m.group(2)),
                   "art_roh": m.group(3).strip(), "titel": m.group(4),
                   "felder": {}, "roh": [z], "quelle": pfad}
            akt["id"] = akt["buchstabe"] + str(akt["zahl"])
            eintraege.append(akt)
            letztes = None
            continue
        if z.startswith("## ") or z.startswith("# "):
            akt = None
            continue
        if akt is None:
            continue
        akt["roh"].append(z)
        m = FELD.match(z)
        if m:
            letztes = m.group(1)
            akt["felder"][letztes] = m.group(2).strip()
        elif z.strip() and letztes:
            akt["felder"][letztes] += " " + z.strip()
    for e in eintraege:
        while e["roh"] and not e["roh"][-1].strip():
            e["roh"].pop()
        a = re.sub(r"\s+", " ", e["art_roh"].upper())
        e["art"] = "STUFE 1 VON N" if re.match(r"^STUFE \d+ VON \d+$", a) else a
        if e["art"] not in ARTEN:
            sys.stderr.write("Warnung: unbekannte Art «%s» bei %s\n" % (e["art_roh"], e["id"]))
    return eintraege


def abhaengig(e):
    """Nummern aus «Hängt ab von»; beginnt das Feld mit Strich, gilt: keine."""
    t = e["felder"].get("Hängt ab von", "").strip()
    if not t or t[0] in "–-—":
        return []
    return [n for n in dict.fromkeys(NUMMER.findall(t)) if n != e["id"]]


def bilder_von(e, quellordner):
    """Liefert (vorher, nachher, weitere) als Dateinamen (ohne bilder/)."""
    feld = e["felder"].get("Vorher / nachher", "")
    namen = list(dict.fromkeys(BILD.findall(feld)))
    # Kurzformen wie «-2» auflösen: alle Dateien Nr-* im Bilderordner dazunehmen
    try:
        for n in sorted(os.listdir(quellordner)):
            if re.match(re.escape(e["id"]) + r"[-.]", n) and BILD.fullmatch(n) and n not in namen:
                namen.append(n)
    except OSError:
        pass
    vorher = next((n for n in namen if "vorher" in n.lower()), None)
    nachher = next((n for n in namen if "nachher" in n.lower() and n != vorher), None)
    weitere = [n for n in namen if n not in (vorher, nachher)]
    return vorher, nachher, weitere


def esc(s):
    return html.escape(s, quote=True)


CSS = """
:root{--dunkel:#241812;--braun:#5B3A29;--mittel:#976B3F;--gold:#C49A6C;--grau:#8C7B6B;--sand:#DCD0C2;--hell:#F4EEE7;--karte:#FBF8F4}
*{box-sizing:border-box}
html{font-size:100%}
body{margin:0;background:var(--hell);color:var(--dunkel);font:16px/1.5 Inter,system-ui,sans-serif;padding-bottom:7rem}
header.kopf{background:var(--sand);border-bottom:6px solid var(--mittel);padding:1.25rem 1rem}
.wrap{max-width:62rem;margin:0 auto;padding:0 1rem}
h1{margin:0 0 .5rem;font-size:1.6rem;color:var(--dunkel)}
h2{font-size:1.1rem;margin:1rem 0 .4rem}
.zahlen{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0;padding:0;list-style:none}
.zahlen li{background:var(--hell);border:1px solid var(--grau);border-radius:4px;padding:.2rem .6rem}
a.vorschau{display:inline-block;margin-top:.5rem;padding:.5rem 1rem;min-height:36px;background:var(--braun);color:var(--hell);text-decoration:none;border-radius:4px;font-weight:600}
a:focus-visible,button:focus-visible,textarea:focus-visible{outline:3px solid var(--dunkel);outline-offset:2px;box-shadow:0 0 0 6px var(--hell)}
article.punkt{background:var(--karte);border:1px solid var(--grau);border-left:8px solid var(--gold);border-radius:4px;margin:1.25rem 0;padding:1rem}
article.punkt[data-wahl=ja]{border-left-color:var(--braun)}
article.punkt[data-wahl=streichen]{border-left-color:var(--dunkel);background:var(--sand)}
article.punkt[data-wahl=aendern]{border-left-style:dashed;border-left-color:var(--braun)}
article h3{margin:0 0 .5rem;font-size:1.15rem;line-height:1.3}
.art{display:inline-block;font-size:.8rem;font-weight:700;letter-spacing:.03em;background:var(--sand);border:1px solid var(--grau);border-radius:3px;padding:0 .4rem;margin:0 .3rem;vertical-align:middle}
dl{margin:.5rem 0;display:grid;grid-template-columns:11rem 1fr;gap:.35rem 1rem}
dt{font-weight:700;color:var(--braun)}
dd{margin:0;overflow-wrap:anywhere}
.bilder{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:.75rem 0}
.bilder figure{margin:0;border:1px solid var(--grau);background:var(--hell);padding:.5rem;border-radius:4px}
.bilder figcaption{font-weight:700;margin-bottom:.3rem}
.bilder img{max-width:100%;height:auto;display:block}
.fehlt{padding:1.5rem .5rem;text-align:center;border:1px dashed var(--grau);color:var(--braun)}
.weitere{display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:.75rem;margin:.5rem 0}
.weitere figure{margin:0;font-size:.85rem}
.weitere img{max-width:100%;height:auto;border:1px solid var(--grau)}
.nichtgebaut{background:var(--sand);border:1px solid var(--grau);padding:.5rem .75rem;border-radius:4px;font-weight:600;margin:.5rem 0}
.strittig{border:1px solid var(--braun);padding:.4rem .6rem;border-radius:4px;margin:.5rem 0;background:var(--sand)}
.knoepfe{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem}
.knoepfe button{min-height:36px;min-width:6rem;padding:.35rem 1rem;font:inherit;font-weight:600;color:var(--dunkel);background:var(--hell);border:2px solid var(--braun);border-radius:4px;cursor:pointer}
.knoepfe button:hover{background:var(--sand)}
.knoepfe button[aria-pressed=true]{background:var(--braun);color:var(--hell)}
.knoepfe button[aria-pressed=true]::before{content:"\\2713\\00a0"}
.notiz{display:none;margin-top:.5rem}
.notiz.offen{display:block}
.notiz label{display:block;font-weight:600;margin-bottom:.2rem}
.notiz textarea{width:100%;min-height:4.5rem;font:inherit;color:var(--dunkel);background:#fff;border:2px solid var(--braun);border-radius:4px;padding:.4rem}
.hinweis{display:none;margin-top:.5rem;padding:.5rem .75rem;border:2px solid var(--dunkel);background:var(--hell);border-radius:4px;font-weight:600}
.hinweis.offen{display:block}
footer.leiste{position:fixed;left:0;right:0;bottom:0;background:var(--sand);border-top:4px solid var(--gold);padding:.6rem 1rem;z-index:10}
footer .innen{max-width:62rem;margin:0 auto;display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}
footer button{min-height:40px;padding:.4rem 1.2rem;font:inherit;font-weight:700;color:var(--hell);background:var(--braun);border:2px solid var(--dunkel);border-radius:4px;cursor:pointer}
footer .meldung{font-weight:600}
footer textarea{display:none;width:100%;min-height:3.5rem;font:inherit;border:2px solid var(--braun);border-radius:4px;padding:.4rem;color:var(--dunkel);background:#fff}
footer textarea.offen{display:block}
@media (max-width:640px){dl{grid-template-columns:1fr}.bilder{grid-template-columns:1fr}body{padding-bottom:11rem}}
"""

JS = r"""
(function(){
  var KEY = "aenderungsliste-auswahl-v1";
  var state = {};
  try { var s = localStorage.getItem(KEY); if (s) state = JSON.parse(s) || {}; } catch (e) { state = {}; }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  var arts = Array.prototype.slice.call(document.querySelectorAll("article.punkt"));
  function ordnung(a, b){
    var x = a.match(/^([A-Z]+)(\d+)$/), y = b.match(/^([A-Z]+)(\d+)$/);
    if (x[1] !== y[1]) return x[1] < y[1] ? -1 : 1;
    return parseInt(x[2], 10) - parseInt(y[2], 10);
  }
  function zeige(art){
    var id = art.getAttribute("data-id");
    var st = state[id] || {};
    var wahl = st.w || "";
    art.setAttribute("data-wahl", wahl);
    var knoepfe = art.querySelectorAll(".knoepfe button");
    for (var i = 0; i < knoepfe.length; i++) {
      knoepfe[i].setAttribute("aria-pressed", knoepfe[i].getAttribute("data-w") === wahl ? "true" : "false");
    }
    var n = art.querySelector(".notiz");
    if (n) {
      n.className = "notiz" + (wahl === "aendern" ? " offen" : "");
      var ta = n.querySelector("textarea");
      if (ta && ta.value !== (st.n || "")) ta.value = st.n || "";
    }
    var h = art.querySelector(".hinweis");
    if (h) {
      var dep = (art.getAttribute("data-dependents") || "").split(" ").filter(Boolean).sort(ordnung);
      if (wahl === "streichen" && dep.length) {
        h.textContent = "Achtung: Davon hängen andere Punkte ab: " + dep.join(", ") + ". Prüfe, ob diese ohne " + id + " noch sinnvoll sind.";
        h.className = "hinweis offen";
      } else { h.textContent = ""; h.className = "hinweis"; }
    }
  }
  function text(){
    var ja = [], st = [], ae = [];
    var ids = Object.keys(state).sort(ordnung);
    for (var i = 0; i < ids.length; i++) {
      var w = state[ids[i]].w;
      if (w === "ja") ja.push(ids[i]);
      else if (w === "streichen") st.push(ids[i]);
      else if (w === "aendern") ae.push("Ändern " + ids[i] + ": «" + String(state[ids[i]].n || "").replace(/\s+/g, " ").trim() + "»");
    }
    var teile = [];
    if (ja.length) teile.push("Ja " + ja.join(" "));
    if (st.length) teile.push("Streichen " + st.join(" "));
    for (var j = 0; j < ae.length; j++) teile.push(ae[j]);
    return "Auswahl David: " + teile.join(" · ");
  }
  arts.forEach(function(art){
    var id = art.getAttribute("data-id");
    art.addEventListener("click", function(ev){
      var b = ev.target.closest ? ev.target.closest(".knoepfe button") : null;
      if (!b) return;
      var w = b.getAttribute("data-w");
      var cur = state[id] || {};
      if (cur.w === w) { delete state[id]; } else { state[id] = {w: w, n: cur.n || ""}; }
      save(); zeige(art);
      if (w === "aendern" && state[id]) { var ta = art.querySelector("textarea"); if (ta) ta.focus(); }
    });
    var ta = art.querySelector("textarea");
    if (ta) ta.addEventListener("input", function(){
      state[id] = {w: "aendern", n: ta.value}; save();
    });
    zeige(art);
  });
  var kopier = document.getElementById("kopieren");
  var meld = document.getElementById("meldung");
  var feld = document.getElementById("ausgabe");
  function rueckfall(t){
    feld.value = t; feld.className = "offen"; feld.focus(); feld.select();
    meld.textContent = "Kopieren nicht möglich. Text ist markiert: mit Strg+C kopieren.";
  }
  kopier.addEventListener("click", function(){
    var t = text();
    feld.className = ""; meld.textContent = "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function(){ meld.textContent = "Kopiert."; }, function(){ rueckfall(t); });
    } else { rueckfall(t); }
  });
})();
"""


def baue_html(eintraege, zaehl_art, zaehl_her, abh_von):
    """abh_von: id -> Liste der Einträge, die von id abhängen."""
    teile = []
    for e in eintraege:
        f = e["felder"]
        nicht = e["art"] == "NICHT GEBAUT"
        t = ['<article class="punkt" id="%s" data-id="%s" data-dependents="%s">'
             % (esc(e["id"]), esc(e["id"]), esc(" ".join(abh_von.get(e["id"], []))))]
        t.append('<h3>%s<span class="art">%s</span>%s</h3>' % (esc(e["id"]), esc(e["art_roh"]), esc(e["titel"])))
        if nicht:
            t.append('<p class="nichtgebaut">Nicht gebaut. Nur zur Information, hier ist nichts zu entscheiden.</p>')
        t.append("<dl>")
        for name in FELDER:
            if name in ("Vorher / nachher", "STRITTIG"):
                continue
            if name in f:
                t.append("<dt>%s</dt><dd>%s</dd>" % (esc(name), esc(f[name])))
        t.append("</dl>")
        s = f.get("STRITTIG", "").strip()
        if s and not s.lower().startswith("nein"):
            t.append('<div class="strittig"><strong>Strittig:</strong> %s</div>' % esc(s))
        elif s:
            t.append("<dl><dt>Strittig</dt><dd>%s</dd></dl>" % esc(s))
        # Bilder
        v, n, w = e["_bilder"]
        if v or n or e["_bildfeld"] not in ("", "–", "-"):
            def fig(label, name):
                if name and name in e["_vorhanden"]:
                    return ('<figure><figcaption>%s</figcaption><img src="bilder/%s" alt="%s: %s %s" '
                            'onerror="this.outerHTML=\'&lt;div class=fehlt&gt;Bild fehlt&lt;/div&gt;\'"></figure>'
                            % (label, esc(name), label, esc(e["id"]), esc(e["titel"])))
                return '<figure><figcaption>%s</figcaption><div class="fehlt">Bild fehlt</div></figure>' % label
            t.append('<div class="bilder">%s%s</div>' % (fig("Vorher", v), fig("Nachher", n)))
        if w:
            t.append('<div class="weitere">')
            for name in w:
                if name in e["_vorhanden"]:
                    t.append('<figure><img src="bilder/%s" alt="Weiteres Bild %s"><figcaption>%s</figcaption></figure>'
                             % (esc(name), esc(e["id"]), esc(name)))
                else:
                    t.append('<figure><div class="fehlt">Bild fehlt: %s</div></figure>' % esc(name))
            t.append("</div>")
        if not nicht:
            t.append('<div class="knoepfe" role="group" aria-label="Entscheid zu %s">' % esc(e["id"]))
            t.append('<button type="button" data-w="ja" aria-pressed="false">Ja</button>')
            t.append('<button type="button" data-w="streichen" aria-pressed="false">Streichen</button>')
            t.append('<button type="button" data-w="aendern" aria-pressed="false">Ändern</button>')
            t.append("</div>")
            t.append('<div class="hinweis" role="status" aria-live="polite"></div>')
            t.append('<div class="notiz"><label for="n-%s">Notiz zu %s: was soll anders sein?</label>'
                     '<textarea id="n-%s"></textarea></div>' % (esc(e["id"]), esc(e["id"]), esc(e["id"])))
        t.append("</article>")
        teile.append("\n".join(t))

    zahlen = "".join('<li>%s: <strong>%d</strong></li>' % (esc(a), zaehl_art.get(a, 0)) for a in ARTEN)
    her = "".join('<li>Herkunft %s: <strong>%d</strong></li>' % (esc(h), c) for h, c in sorted(zaehl_her.items()))
    return """<!doctype html>
<html lang="de-CH">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Änderungsliste</title>
<style>%s</style>
</head>
<body>
<header class="kopf"><div class="wrap">
<h1>Änderungsliste</h1>
<p>Insgesamt %d Punkte. Wähle bei jedem Punkt Ja, Streichen oder Ändern. Unten kopierst du die Auswahl.</p>
<h2>Je Art</h2><ul class="zahlen">%s</ul>
<h2>Je Herkunft</h2><ul class="zahlen">%s</ul>
<a class="vorschau" href="neu/index.html">Vorschau öffnen</a>
</div></header>
<main class="wrap">
%s
</main>
<footer class="leiste"><div class="innen">
<button type="button" id="kopieren">Auswahl kopieren</button>
<span class="meldung" id="meldung" role="status" aria-live="polite"></span>
<textarea id="ausgabe" readonly aria-label="Auswahltext"></textarea>
</div></footer>
<script>%s</script>
</body>
</html>
""" % (CSS, len(eintraege), zahlen, her, "\n".join(teile), JS)


def baue_md(eintraege, zaehl_art, zaehl_her):
    z = ["# Änderungsliste", "", "Punkte insgesamt: %d" % len(eintraege), "", "## Je Art", ""]
    z += ["- %s: %d" % (a, zaehl_art.get(a, 0)) for a in ARTEN]
    z += ["", "## Je Herkunft", ""]
    z += ["- %s: %d" % (h, c) for h, c in sorted(zaehl_her.items())]
    z += ["", "## Einträge", ""]
    for e in eintraege:
        z += e["roh"] + [""]
    return "\n".join(z).rstrip() + "\n"


def main():
    if len(sys.argv) != 4:
        sys.exit("Aufruf: python3 -I werkzeuge/aenderungsliste.py A.md B.md ZIELORDNER")
    pa, pb, ziel = sys.argv[1:]
    eintraege = lese(pa) + lese(pb)
    gesehen = set()
    for e in eintraege:
        if e["id"] in gesehen:
            sys.stderr.write("Warnung: Nummer doppelt: %s\n" % e["id"])
        gesehen.add(e["id"])
    eintraege.sort(key=lambda e: (e["buchstabe"], e["zahl"]))

    os.makedirs(os.path.join(ziel, "bilder"), exist_ok=True)
    zaehl_art, zaehl_her = {}, {}
    abh_von = {}
    for e in eintraege:
        zaehl_art[e["art"]] = zaehl_art.get(e["art"], 0) + 1
        zaehl_her[e["buchstabe"]] = zaehl_her.get(e["buchstabe"], 0) + 1
        for n in abhaengig(e):
            abh_von.setdefault(n, []).append(e["id"])
        quelle = os.path.join(os.path.dirname(os.path.abspath(e["quelle"])), "bilder")
        v, n, w = bilder_von(e, quelle)
        e["_bilder"] = (v, n, w)
        e["_bildfeld"] = e["felder"].get("Vorher / nachher", "").strip()
        e["_vorhanden"] = set()
        for name in [x for x in (v, n) if x] + w:
            src = os.path.join(quelle, name)
            if os.path.isfile(src):
                shutil.copyfile(src, os.path.join(ziel, "bilder", name))
                e["_vorhanden"].add(name)
            else:
                sys.stderr.write("Hinweis: Bild fehlt: %s (%s)\n" % (name, e["id"]))
    for k in abh_von:
        abh_von[k] = sorted(dict.fromkeys(abh_von[k]), key=lambda s: (s[0], int(s[1:])))

    with open(os.path.join(ziel, "AENDERUNGSLISTE.md"), "w", encoding="utf-8") as f:
        f.write(baue_md(eintraege, zaehl_art, zaehl_her))
    with open(os.path.join(ziel, "aenderungsliste.html"), "w", encoding="utf-8") as f:
        f.write(baue_html(eintraege, zaehl_art, zaehl_her, abh_von))
    print("%d Einträge geschrieben nach %s" % (len(eintraege), ziel))


if __name__ == "__main__":
    main()
