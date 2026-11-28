#!/usr/bin/env python3
"""Testserver für die gebaute Kopie. Aufruf: python3 -I werkzeuge/testserver.py [Port ...]  (Standard 8791)
Liefert den Ordner werkzeuge/site/ aus: dort liegt nach `sh werkzeuge/testserver.sh` die Kopie von neu/ plus Messhilfen.
Jeder Port ist im Browser ein eigener Speicher (eigene Test-Dokumente). Mit Profil-Erlaubnis (für Messungen mit Profiler): Port 8793."""
import http.server, socketserver, threading, os, sys
W = os.path.dirname(os.path.abspath(__file__)); os.chdir(os.path.join(W, "site"))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        if self.server.server_address[1] == 8793: self.send_header("Document-Policy", "js-profiling")
        super().end_headers()
socketserver.ThreadingTCPServer.allow_reuse_address = True
ports = [int(p) for p in sys.argv[1:]] or [8791]
ss = [socketserver.ThreadingTCPServer(("127.0.0.1", p), H) for p in ports]
for s in ss[1:]: threading.Thread(target=s.serve_forever, daemon=True).start()
print("läuft auf", ", ".join("http://127.0.0.1:%d/neu/index.html" % p for p in ports), flush=True)
ss[0].serve_forever()
