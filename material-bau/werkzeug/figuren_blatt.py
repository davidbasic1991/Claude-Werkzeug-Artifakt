#!/usr/bin/env python3
# Kontaktbogen aus den Stichproben-PNG (nur zum Ansehen). Aufruf: figuren_blatt.py ausgabe.png paket1 paket2 ...
import sys, glob, os
from PIL import Image, ImageDraw
P = "/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung/material-bau/roh"
out = sys.argv[1]; pk = sys.argv[2:]
T = 170
zeilen = []
for p in pk:
    fs = sorted(glob.glob("%s/%s/stichprobe/*.png" % (P, p)))
    zeilen.append((p, fs))
W = T * 5; H = (T * 2 + 14) * len(pk)
img = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(img)
y = 0
for p, fs in zeilen:
    d.text((4, y + 1), p, fill=(200, 0, 0))
    for i, f in enumerate(fs[:10]):
        try:
            im = Image.open(f).convert("RGBA"); im.thumbnail((T - 6, T - 6))
            bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
            img.paste(bg.convert("RGB"), ((i % 5) * T + 3, y + 14 + (i // 5) * T + 3))
        except Exception as e:
            pass
    y += T * 2 + 14
img.save(out)
