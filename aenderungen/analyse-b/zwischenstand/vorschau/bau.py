import os, re, html
D = os.path.dirname(os.path.abspath(__file__))
TEILE = [
    ('kaesten', 'Kästen und Kasteneinsätze', 'Opus B', 'b1.html'),
    ('lernpfad', 'Lernpfad, Wegweiser, Bänder, K-Balken', 'Opus B', 'b2.html'),
    ('felder', 'Felder, Lerncheck und Tabellen', 'Opus B', 'b34.html'),
    ('format', 'Formatvorlagen, Titelseiten, Kapitelköpfe', 'Opus A', 'a1.html'),
    ('seiten', 'Verzeichnis, Kopf/Fuss, Seitenzahlen, Reiter', 'Opus A', 'a2.html'),
    ('grafik', 'Piktogramme, Formen, Diagramme', 'Opus A', 'a3.html'),
]
FARBEN = [
    ('A', 'Lernpfad 1.05', [('Auftrag', '#391809'), ('Wissen', '#8b4303'), ('Einstieg', '#b99268'), ('Lerncheck', '#eca204'), ('K-Balken', '#70330d'), ('Creme', '#fbf5e9')]),
    ('B', 'Lernpfad 2.06', [('Auftrag', '#5b3726'), ('Wissen', '#6e7347'), ('Lerncheck', '#94643f'), ('Nachschlagen', '#7d4b33'), ('Chip', '#a4502c'), ('K-Balken', '#653f2d')]),
    ('C', 'Arbeitsdossier 2.05 · 2.07 · 2.08', [('Band', '#5b3a29'), ('Linie', '#c49a6c'), ('Tabellenkopf', '#eadfd2'), ('Fertig, wenn', '#2f5228'), ('Schneller fertig?', '#2e4a66'), ('Begriff', '#976b3f')]),
]

def teil(id_, titel, wer, datei):
    p = os.path.join(D, datei)
    if os.path.exists(p):
        inhalt = open(p, encoding='utf-8').read()
        n = len(re.findall(r'<figure[ >]', inhalt))
        status = '%d Varianten' % n
    else:
        inhalt = '<p class="folgt">Die Muster von Opus A kommen in Kürze dazu.</p>'
        n = 0
        status = 'folgt'
    return n, ('<section class="teil" id="%s"><header class="teil-kopf"><h2>%s</h2><span class="chip">%s</span><span class="chip leise">%s</span></header>'
               '<div class="papier">%s</div></section>') % (id_, html.escape(titel), wer, status, inhalt)

def main():
    sek, nav, total = [], [], 0
    for t in TEILE:
        n, s = teil(*t)
        total += n
        sek.append(s)
        nav.append('<a href="#%s">%s</a>' % (t[0], html.escape(t[1].split(',')[0])))
    farb = []
    for k, name, liste in FARBEN:
        felder = ''.join('<div class="fz"><span class="fl" style="background:%s"></span><b>%s</b><code>%s</code></div>' % (h, html.escape(r), h) for r, h in liste)
        farb.append('<div class="fw"><h3><span class="buchst">%s</span>%s</h3><div class="fr">%s</div></div>' % (k, html.escape(name), felder))
    seite = open(os.path.join(D, 'huelle.html'), encoding='utf-8').read()
    seite = seite.replace('{{NAV}}', ''.join(nav)).replace('{{FARBEN}}', ''.join(farb)).replace('{{TEILE}}', ''.join(sek)).replace('{{TOTAL}}', str(total))
    open(os.path.join(D, 'plan-muster.html'), 'w', encoding='utf-8').write(seite)
    print('Varianten gesamt', total)

main()
