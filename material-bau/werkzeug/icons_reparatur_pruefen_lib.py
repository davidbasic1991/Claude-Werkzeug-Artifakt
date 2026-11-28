# Hilfsmodul: ordnet Icon-id der Rohdatei zu.
import os, re, json
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
ROH = P + '/material-bau/roh'
EPS = 0.005 + 1e-9
verz = json.load(open(P + '/material-bau/verzeichnis/icons.json', encoding='utf-8'))
meta_h = json.load(open(ROH + '/healthicons/pkg/package/public/icons/meta-data.json', encoding='utf-8'))
hpfad = dict((m['id'], m['path']) for m in meta_h)

def rohdatei(pid, i):
    if pid == 'lucide': return ROH + '/lucide-static/pkg/package/icons/%s.svg' % i
    if pid.startswith('healthicons-'):
        return ROH + '/healthicons/pkg/package/public/icons/svg/%s/%s.svg' % (pid.split('-')[1], hpfad[i])
    if pid.startswith('tabler-'): return ROH + '/tabler-icons/pkg/package/icons/%s/%s.svg' % (pid.split('-')[1], i)
    if pid.startswith('phosphor-'):
        w = pid.split('-')[1]
        return ROH + '/phosphor-icons-core/pkg/package/assets/%s/%s%s.svg' % (w, i, '' if w == 'regular' else '-' + w)
    if pid == 'bootstrap-icons': return ROH + '/bootstrap-icons/pkg/package/icons/%s.svg' % i
    if pid.startswith('heroicons-'): return ROH + '/heroicons/pkg/package/24/%s/%s.svg' % (pid.split('-')[1], i)
    if pid.startswith('material-'): return ROH + '/material-symbols-svg-400/pkg/package/%s/%s.svg' % (pid.split('-')[1], i)
    if pid == 'fontawesome':
        st, nm = i.split('-', 1)
        return ROH + '/fortawesome-fontawesome-free/pkg/package/svgs/%s/%s.svg' % (st, nm)
    raise KeyError(pid)

