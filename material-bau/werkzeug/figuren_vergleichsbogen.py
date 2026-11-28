#!/usr/bin/env python3
# Kontaktbogen: links Roh-SVG, rechts neues s, fuer 40 vorher defekte Eintraege je Paket (bioicons, openclipart, patternmonster).
import sys, os, re, json, glob, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import P
from PIL import Image, ImageDraw
R = P + "/material-bau/roh"
txt = open(P + "/material-bau/werkzeug/namen-pfade-defekt.txt", encoding="utf-8").read()
def ids(pk):
    m = re.search(r"^%s: \d+ von[^\n]*\n\s*([^\n]*)" % pk, txt, flags=re.M)
    return m.group(1).split() if m else []
def entries(pid):
    v = [x for x in json.load(open(P + "/material-bau/verzeichnis/figuren.json")) if x["id"] == pid][0]
    out = {}
    for t in v["teile"]:
        for e in json.load(open(P + "/" + t["datei"], encoding="utf-8"))["eintraege"]: out[e["id"]] = e
    return out
def wahl(defekt, alle, pflicht, n=40):
    sel = [i for i in pflicht if i in alle]
    rest = [i for i in defekt if i in alle and i not in sel]
    step = max(1, len(rest) // max(1, (n - len(sel))))
    for i in rest[::step]:
        if len(sel) >= n: break
        sel.append(i)
    return sel
def render(dirn, namen):
    subprocess.run(["qlmanage", "-t", "-s", "200", "-o", dirn] + [os.path.join(dirn, x) for x in namen], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
def bogen(pid, sel, paare, out):
    T = 130
    cols = 5
    zeilen = (len(sel) + cols - 1) // cols
    img = Image.new("RGB", (cols * (2 * T + 6), zeilen * (T + 12)), "white"); d = ImageDraw.Draw(img)
    for k, i in enumerate(sel):
        x = (k % cols) * (2 * T + 6); y = (k // cols) * (T + 12)
        d.text((x + 2, y), str(i)[:34], fill=(200, 0, 0))
        for j, f in enumerate(paare[i]):
            try:
                im = Image.open(f).convert("RGBA"); im.thumbnail((T - 4, T - 4))
                bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
                img.paste(bg.convert("RGB"), (x + j * T + 2, y + 11))
            except Exception: d.text((x + j * T + 5, y + 40), "kein Bild", fill=(0, 0, 0))
        d.line([(x + T, y + 11), (x + T, y + T + 11)], fill=(180, 180, 180))
    img.save(out)
    print(out, len(sel))

def neu_svg(e, farbe="#2b2b2b"):
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="%s" width="200" height="200" style="color:%s">%s</svg>' % (e["vb"], farbe, e["s"].replace("currentColor", farbe))

def lauf(pid, pflicht, rohpfad):
    es = entries(pid)
    defekt = ids(pid)
    sel = wahl(defekt, es, pflicht)
    sd = "%s/%s/stichprobe/vergleich" % (R, pid); os.makedirs(sd, exist_ok=True)
    for f in glob.glob(sd + "/*"): os.remove(f)
    namen = []; paare = {}
    for k, i in enumerate(sel):
        a = "%03d_roh.svg" % k; b = "%03d_neu.svg" % k
        rp = rohpfad(i, es[i])
        if rp:
            txt_ = open(rp, encoding="utf-8", errors="replace").read() if isinstance(rp, str) else rp[0]
            m_ = re.search(r"<svg\b[^>]*>", txt_)
            if m_ and isinstance(rp, str):
                tag = m_.group(0)
                if not re.search(r"viewBox", tag, re.I):
                    w_ = re.search(r'\swidth="([\d.]+)', tag); h_ = re.search(r'\sheight="([\d.]+)', tag)
                    vbx = ' viewBox="0 0 %s %s"' % (w_.group(1), h_.group(1)) if (w_ and h_) else ""
                else: vbx = ""
                tag2 = re.sub(r'\s(width|height)="[^"]*"', "", tag)
                tag2 = tag2[:-1] + vbx + ' width="200" height="200">'
                txt_ = txt_.replace(tag, tag2, 1)
            open(os.path.join(sd, a), "w", encoding="utf-8").write(txt_)
        open(os.path.join(sd, b), "w", encoding="utf-8").write(neu_svg(es[i], "#2b2b2b" if pid != "patternmonster" else "#2b2b2b"))
        namen += [a, b]; paare[i] = [os.path.join(sd, a + ".png"), os.path.join(sd, b + ".png")]
    render(sd, [x for x in namen if os.path.exists(os.path.join(sd, x))])
    bogen(pid, sel, paare, "%s/%s/stichprobe/_vergleich.png" % (R, pid))
    return sel

if __name__ == "__main__":
    import figuren_lib
    # openclipart
    lauf("openclipart", [], lambda i, e: "%s/openclipart/svg/%s.svg" % (R, i))
    # bioicons: Rohpfad ueber Basis-id
    karte = {}
    for lic in ("cc-0", "cc-by-4.0", "cc-by-3.0"):
        for w, ds, fs in os.walk(R + "/bioicons/x/static/icons/" + lic):
            for fn in fs:
                if not fn.endswith(".svg"): continue
                cat = os.path.relpath(w, R + "/bioicons/x/static/icons/" + lic).split(os.sep)[0]
                name = fn[:-4]
                eid = "%s-%s-%s" % (lic.replace("cc-", "cc").replace("-", ""), re.sub(r"\W+", "_", cat)[:12], re.sub(r"\W+", "_", name))
                karte.setdefault(eid, os.path.join(w, fn))
    es = entries("bioicons")
    pf = [i for i, e in es.items() if re.search(r"round_bottomed_flask_1_(100|1000|250)ml$|round_bottomed_flask_2_(100|500)ml$|karyotype_(1|2|10|12|14|20)$|chromosome_1$", i)]
    print("bioicons Pflicht:", pf[:14])
    lauf("bioicons", pf, lambda i, e: karte.get(re.sub(r"-\d+$", "", i)) or karte.get(i))
    # patternmonster: Rohbild aus Mustervorlage ohne Rundung
    t = open(glob.glob(R + "/patternmonster/x/*/src/routes/_index.js")[0], encoding="utf-8").read()
    pm = dict((p["slug"], p) for p in json.loads(t[t.index("["):t.rindex("]") + 1]))
    def pm_roh(i, e):
        p = pm[i]; teile = []
        for k, l in enumerate(p["path"].split("~")):
            op = [1, .7, .45, .3, .2][min(k, 4)]
            l = re.sub(r"\s*/>", "/>", l.replace("'", '"'))
            m = p["mode"]
            attrs = ' fill="currentColor"' if m == "fill" else (' fill="none" stroke="currentColor" stroke-width="1"' + (' stroke-linecap="round" stroke-linejoin="round"' if m == "stroke-join" else ""))
            if op != 1: attrs += ' opacity="%s"' % ("%g" % op).lstrip("0")
            teile.append(re.sub(r"<(\w+)", lambda mm: "<%s%s" % (mm.group(1), attrs), l, count=1))
        return (('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %s %s" width="200" height="200" style="color:#2b2b2b">%s</svg>' % (p["width"], p["height"], "".join(teile))).replace("currentColor", "#2b2b2b"),)
    lauf("patternmonster", ["waves-4", "waves-5", "flower-4", "flower-5", "circles-4"], pm_roh)
