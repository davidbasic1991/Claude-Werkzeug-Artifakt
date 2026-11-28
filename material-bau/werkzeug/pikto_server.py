"""Lokaler Testserver (nur 127.0.0.1): liefert das Projekt aus und nimmt POST /save?name=... entgegen (schreibt nach roh/pikto-pruefung/).
Aufruf: python3 -I pikto_server.py"""
import http.server, os, re, base64, urllib.parse
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
OUT = P + '/material-bau/roh/pikto-pruefung'
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=P, **k)
    def do_POST(self):
        q = urllib.parse.urlparse(self.path)
        name = urllib.parse.parse_qs(q.query).get('name', [''])[0]
        if not re.fullmatch(r'[\w.-]+', name):
            self.send_response(400); self.end_headers(); return
        n = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(n)
        if self.headers.get('X-Png'):
            body = base64.b64decode(body.split(b',', 1)[1])
        open(OUT + '/' + name, 'wb').write(body)
        self.send_response(200); self.end_headers(); self.wfile.write(b'ok')
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', 8765), H).serve_forever()
