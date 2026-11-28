/* test-logo.js (B16, Teil A): Favicon (src/rest/00-kopf.html) und App-Symbol (LOGO_SVG in src/js/20-app.js) sind das Logo von David.
   Aufruf: node material-bau/werkzeug/test-logo.js */
'use strict';
var fs = require('fs'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
var kopf = fs.readFileSync(path.join(P, 'src', 'rest', '00-kopf.html'), 'utf8');
var m = kopf.match(/<link rel="icon" type="image\/svg\+xml" href="data:image\/svg\+xml;base64,([A-Za-z0-9+\/=]+)">/);
pruefe('Favicon als SVG (base64) im Kopf', !!m);
var fav = m ? Buffer.from(m[1], 'base64').toString('utf8') : '';
var app = fs.readFileSync(path.join(P, 'src', 'js', '20-app.js'), 'utf8');
var mm = app.match(/var LOGO_SVG = ("(?:[^"\\]|\\.)*");/);
pruefe('LOGO_SVG in 20-app.js', !!mm);
var logo = mm ? JSON.parse(mm[1]) : '';
pruefe('Favicon und App-Symbol sind dasselbe Logo', fav && fav === logo);
pruefe('Logo ist ein SVG mit viewBox 0 0 100 100', /^<svg[^>]+viewBox="0 0 100 100"/.test(logo));
pruefe('Logo enthält kein Skript', !/<script/i.test(logo) && logo.indexOf('</script') < 0);
pruefe('Braun wie B15 Warmgrau (Rostbraun #8A3F14 oben, #2A1810 unten)', logo.indexOf('stop-color="#8A3F14"') > 0 && logo.indexOf('stop-color="#2A1810"') > 0 && logo.indexOf('#6E4026') < 0);
pruefe('Rückfall zeichneSymbol bleibt', /function zeichneSymbol\(\)/.test(app) && /logo \|\| zeichneSymbol\(\)/.test(app));
console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' FEHLER' : ''));
process.exit(fehler ? 1 : 0);
