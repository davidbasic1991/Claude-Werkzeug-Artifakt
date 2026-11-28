#!/usr/bin/env python3
# Beweis B: baut Kontaktboegen (HTML mit Inline-SVG) aus vorher defekten Icons: Roh-SVG | vorheriger Stand (defekt) | neu.
# Ausgewaehlt werden Icons, die der Leser namen_pfadpruefung.bad_path im Stand VORHER nicht lesen konnte:
# 40 je lucide/bootstrap-icons (gleichmaessig ueber die sortierte Liste verteilt), alle 17 von heroicons.
# Aufruf: python3 -I icons_reparatur_kontaktbogen.py
import sys, os, re, json, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import namen_pfadpruefung as np_
import icons_reparatur_pruefen_lib as lib
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
OUT = P + '/material-bau/roh/icons-reparatur'
verz = dict((v['id'], v) for v in json.load(open(P + '/material-bau/verzeichnis/icons.json', encoding='utf-8')))

def lade(ort, pid):
    res = {}
    for t in verz[pid]['teile']:
        d = json.load(open(ort + '/' + os.path.basename(t['datei']), encoding='utf-8'))
        for e in d['eintraege']:
            res[e['id']] = e
    return res

def svg_neu(pid, e):
    v = verz[pid]
    vb = e.get('vb', v['vb'])
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" %s>%s</svg>' % (vb, v['wurzel'], e['s'])

def roh_svg(pid, i):
    t = open(lib.rohdatei(pid, i), encoding='utf-8').read()
    t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    t = re.sub(r'<svg\b([^>]*)>', lambda m: '<svg' + re.sub(r'\s(width|height|class)="[^"]*"', '', m.group(1)) + '>', t, count=1)
    return t

def defekt(e):
    return any(np_.bad_path(m.group(1)) for m in re.finditer(r'\sd="([^"]*)"', e['s']))

def waehle(pid, n):
    alt = lade(OUT + '/vorher', pid)
    liste = sorted(i for i, e in alt.items() if defekt(e))
    if n is None or len(liste) <= n:
        return liste
    schritt = len(liste) / n
    return [liste[int(k * schritt)] for k in range(n)]

def bogen(name, pids_n):
    zellen = []
    for pid, n in pids_n:
        alt, neu = lade(OUT + '/vorher', pid), lade(P + '/material', pid)
        for i in waehle(pid, n):
            zellen.append((pid, i, roh_svg(pid, i), svg_neu(pid, alt[i]), svg_neu(pid, neu[i])))
    h = ['<!doctype html><meta charset="utf-8"><title>%s</title>' % name,
         '<style>body{font:12px system-ui;margin:12px}.z{display:inline-block;border:1px solid #bbb;margin:4px;padding:4px;width:330px;vertical-align:top}'
         '.z svg{width:96px;height:96px;border:1px solid #eee;background:#fff;color:#000}.r{display:flex;gap:6px}.c{text-align:center;font-size:10px;color:#555}'
         '.d{font-size:11px}.bad{color:#b00;font-weight:bold}</style>',
         '<h3>%s: je Zelle links Roh-SVG, Mitte Stand vorher (defekt), rechts neu. %d Icons.</h3><div id="ergebnis" style="font-weight:bold"></div>' % (name, len(zellen))]
    for pid, i, r, a, nw in zellen:
        h.append('<div class="z" data-pid="%s" data-id="%s"><div><b>%s</b> / %s</div><div class="r">'
                 '<div><div class="r1">%s</div><div class="c">roh</div></div><div><div class="r2">%s</div><div class="c">vorher</div></div>'
                 '<div><div class="r3">%s</div><div class="c">neu</div></div></div><div class="d">...</div></div>' % (pid, i, pid, i, r, a, nw))
    h.append('''<script>
// Pixelvergleich: jede Zelle roh gegen neu (und roh gegen vorher) auf 96x96 Canvas, Anzahl abweichender Pixel (Differenz >40 von 255 im Alphakanal)
function px(svgEl){return new Promise(function(res){var s=new XMLSerializer().serializeToString(svgEl);
 if(s.indexOf('xmlns=')<0)s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 s=s.replace('<svg','<svg width="96" height="96" color="#000"');
 var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=c.height=96;var x=c.getContext('2d');x.drawImage(im,0,0,96,96);res(x.getImageData(0,0,96,96).data)};
 im.onerror=function(){res(null)};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}
function diff(a,b){if(!a||!b)return -1;var n=0,on=0;for(var i=3;i<a.length;i+=4){if(a[i]>40||b[i]>40)on++;if(Math.abs(a[i]-b[i])>40)n++}return [n,on]}
(async function(){var zs=document.querySelectorAll('.z'),out=[],sumN=0,sumA=0,tot=0,maxN=0,maxId='',leer=0;
 for(var z of zs){var r=await px(z.querySelector('.r1 svg')),a=await px(z.querySelector('.r2 svg')),n=await px(z.querySelector('.r3 svg'));
  var dn=diff(r,n),da=diff(r,a);var t=z.querySelector('.d');
  t.innerHTML='roh/neu: <span class="'+(dn[0]>0?'bad':'')+'">'+dn[0]+' von '+dn[1]+' px abweichend</span>; roh/vorher: '+da[0]+' px';
  if(dn[0]>maxN){maxN=dn[0];maxId=z.dataset.pid+'/'+z.dataset.id}if(dn[1]==0)leer++;
  out.push([z.dataset.pid,z.dataset.id,dn[0],dn[1],da[0]]);tot++;sumN+=dn[0]>0?1:0;sumA+=da[0]>0?1:0}
 window.__erg=out;document.getElementById('ergebnis').textContent='Zellen '+tot+'; roh/neu mit Pixelabweichung: '+sumN+'; roh/vorher mit Abweichung: '+sumA+'; max roh/neu px: '+maxN+' ('+maxId+'); leere Zellen: '+leer;document.title='fertig'})();
</script>''')
    with open(OUT + '/' + name + '.html', 'w', encoding='utf-8') as f:
        f.write('\n'.join(h))
    return len(zellen)

print(bogen('kontaktbogen-lucide', [('lucide', 40)]))
print(bogen('kontaktbogen-bootstrap', [('bootstrap-icons', 40)]))
print(bogen('kontaktbogen-heroicons', [('heroicons-outline', None), ('heroicons-solid', None)]))
