/* == 90-hilfe-adapter.js: Adapter «Claude-Hilfen» (AUFBAU §13, dritter Adapter). ==
   EINZIGE Stelle, die Claude fragt. Läuft über LW.faehigkeit('sample'). Kein anderes Modul ruft Claude direkt.
   Für eine App ohne Claude: vor den Skripten `window.LW_OHNE_CLAUDE = true` setzen oder LW.hilfe.abschalten() rufen;
   dann ist LW.hilfe.da() falsch, alle Knöpfe sind mit Grund gesperrt, es geht keine Anfrage hinaus.
   Datenschutz: Jede Anfrage läuft über LW.hilfe.senden(); der Dialog zeigt den Text, und erst der Klick sendet. */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el, H = LW.hilfe = LW.hilfe || {};
  var KEY = 'lw-hilfe-aus';
  var quelle = null, geprueft = false, aus = false, gesperrt = '';
  var G = {
    aus: 'Die Claude-Hilfen sind ausgeschaltet.',
    wartet: 'Die Verbindung zu Claude wird noch geprüft. Versuch es in ein paar Sekunden noch einmal.',
    fehlt: 'Claude ist hier nicht verfügbar. Diese Hilfe braucht das Internet und deine Anmeldung bei Claude.',
    offline: 'Kein Internet. Diese Hilfe braucht eine Verbindung zu Claude.',
    modus: 'Im Modus «Lernende» gibt es keine Claude-Hilfen.'
  };
  H.MAX_ZEICHEN = 12000;   // Text der Nutzerin je Anfrage (die Laufzeit erlaubt mehr; kurze Anfragen sind schneller und sparen Kontingent)
  H.anfragen = 0;          // Zähler: so viele Anfragen gingen wirklich hinaus

  try { aus = localStorage.getItem(KEY) === '1'; } catch (e) { /* egal */ }
  var fest = !!window.LW_OHNE_CLAUDE;   // fest abgeschaltet (App ohne Claude): es wird nicht einmal nach der Fähigkeit gefragt
  if (fest) aus = true;

  H.bereit = (fest ? Promise.resolve(null) : LW.faehigkeit('sample')).then(function (fn) {
    quelle = typeof fn === 'function' ? fn : null;
    geprueft = true;
    LW.melde('hilfe', { da: H.da() });
    return H.da();
  });

  /* '' = verfügbar, sonst der Grund in einem Satz */
  H.grund = function () {
    if (aus) return G.aus;
    if (LW.zustand.modus !== 'bearbeiten') return G.modus;
    if (!geprueft) return G.wartet;
    if (!quelle) return G.fehlt;
    if (gesperrt) return gesperrt;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return G.offline;
    return '';
  };
  H.da = function () { return H.grund() === ''; };
  H.istAus = function () { return aus; };
  H.abschalten = function () {
    aus = true;
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* egal */ }
    LW.melde('hilfe', { da: false });
  };
  H.einschalten = function () {
    if (fest) return false;
    aus = false;
    try { localStorage.removeItem(KEY); } catch (e) { /* egal */ }
    LW.melde('hilfe', { da: H.da() });
    return true;
  };

  /* Schweizer Rechtschreibung erzwingen: Auch wenn Claude ein «ß» schreibt, kommt «ss» an. */
  H.zuSchweiz = function (text) { return String(text == null ? '' : text).replace(/ß/g, 'ss').replace(/ẞ/g, 'SS'); };

  /* ---------- Fehler von Claude in klare Sätze übersetzen ---------- */
  var DAUERHAFT = { not_granted: 1, sampling_disabled: 1, not_declared: 1, capability_disabled: 1, capability_removed: 1 };
  function meldung(code, e) {
    switch (code) {
      case 'not_granted': return 'Du hast Claude für dieses Werkzeug nicht erlaubt. Darum bleibt diese Hilfe bis zum Neuladen der Seite gesperrt.';
      case 'sampling_disabled': return 'Claude ist für dieses Konto nicht verfügbar.';
      case 'not_declared': case 'capability_disabled': case 'capability_removed': return 'Claude ist in dieser Ansicht nicht verfügbar.';
      case 'rate_limited': return e && e.reason === 'usage_limit' ? 'Dein Kontingent bei Claude ist aufgebraucht. Versuch es später noch einmal.' : 'Zu viele Anfragen auf einmal. Warte kurz und versuch es noch einmal.';
      case 'session_expired': return 'Deine Anmeldung bei Claude ist abgelaufen. Melde dich neu an.';
      case 'refused': return 'Claude hat diese Anfrage abgelehnt.';
      case 'empty_completion': return 'Claude hat keine Antwort gegeben.';
      case 'prompt_too_large': case 'zu_lang': return 'Der Text ist zu lang. Markiere einen kürzeren Teil.';
      case 'cancelled': return 'Abgebrochen.';
      case 'invalid_json': return 'Die Antwort von Claude war nicht lesbar. Versuch es noch einmal.';
      case 'gekuerzt': return 'Die Antwort von Claude wurde abgeschnitten. Markiere einen kürzeren Teil.';
      default: return 'Die Verbindung zu Claude ist abgebrochen. Versuch es noch einmal.';
    }
  }
  function fehler(code, text, e) { return { code: code, meldung: text || meldung(code, e), dauerhaft: !!DAUERHAFT[code] }; }

  /* Antwort als JSON lesen: ganz, oder der Inhalt eines Code-Blocks, oder vom ersten { [ bis zum letzten } ] */
  H.liesJson = function (text) {
    var t = String(text || '').trim(), versuche = [t];
    var zaun = /```(?:json)?\s*([\s\S]*?)```/.exec(t);
    if (zaun) versuche.push(zaun[1].trim());
    var a = t.search(/[{\[]/), b = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']'));
    if (a >= 0 && b > a) versuche.push(t.slice(a, b + 1));
    for (var i = 0; i < versuche.length; i++) {
      try { var v = JSON.parse(versuche[i]); if (v !== null && typeof v === 'object') return v; } catch (e) { /* nächster Versuch */ }
    }
    return undefined;
  };

  /* Die eine Stelle, an der die Anfrage hinausgeht. Nicht öffentlich: Module benutzen H.senden (mit Anzeige vor dem Senden). */
  function frage(auftrag, opt) {
    var g = H.grund();
    if (g) return Promise.reject(fehler(aus ? 'aus' : 'nicht_da', g));
    if (typeof auftrag !== 'string' || !auftrag.trim()) return Promise.reject(fehler('leer', 'Es gibt keinen Text zum Senden.'));
    var o = { modelTier: opt.stufe === 'schnell' ? 'quick' : 'default' };
    if (opt.signal) o.signal = opt.signal;
    if (opt.neu) o.cache = false;
    H.anfragen += 1;
    return Promise.resolve().then(function () { return quelle(auftrag, o); }).then(function (r) {
      var text = String(r && r.text || '');
      if (opt.schweiz !== false) text = H.zuSchweiz(text);
      var out = { text: text, gekuerzt: !!(r && r.truncated) };
      if (opt.json) {
        if (out.gekuerzt) throw fehler('gekuerzt');
        out.daten = H.liesJson(text);
        if (out.daten === undefined) throw fehler('invalid_json');
      }
      return out;
    }, function (e) {
      var code = e && typeof e.code === 'string' ? e.code : 'upstream_error';
      var f = fehler(code, null, e);
      if (f.dauerhaft) { gesperrt = f.meldung; LW.melde('hilfe', { da: false }); }
      throw f;
    });
  }

  /* ---------- Anfrage mit Anzeige vor dem Senden ----------
     def: { titel, wozu: 'die Grammatik prüft', text: Text der Nutzerin (wird gezeigt), auftrag: ganze Anfrage,
            stufe?: 'schnell', json?: true, schweiz?: false, neu?: true }
     -> Promise<{ text, daten?, gekuerzt }>; bei Abbruch oder Fehler: abgelehnt mit { code, meldung }. Nie ein zweiter Versuch von selbst. */
  H.senden = function (def) {
    return new Promise(function (ok, nein) {
      var g = H.grund();
      if (g) { ui.toast(g, 'hinweis'); nein(fehler(aus ? 'aus' : 'nicht_da', g)); return; }
      if (String(def.text || '').length > H.MAX_ZEICHEN) { var f0 = fehler('zu_lang', 'Der Text ist zu lang (mehr als ' + H.MAX_ZEICHEN.toLocaleString('de-CH') + ' Zeichen). Markiere einen kürzeren Teil.'); ui.toast(f0.meldung, 'hinweis'); nein(f0); return; }
      var fertig = false, laeuft = null;
      var status = el('p', { class: 'lw-text-leise', 'data-hilfe': 'status', role: 'status', 'aria-live': 'polite' });
      var inhalt = el('div', { class: 'lw-feldgruppe lw-hilfe-senden' }, [
        el('p', { text: 'Dieser Text geht an Claude (Anthropic), damit Claude ' + def.wozu + '. Er geht erst hinaus, wenn du auf «An Claude senden» klickst.' }),
        el('pre', { class: 'lw-hilfe-text', 'data-hilfe': 'gesendet', tabindex: '0', 'aria-label': 'Text, der an Claude geht', text: def.text }),
        el('p', { class: 'lw-text-leise', text: 'Sende keine Namen und keine Angaben von Lernenden. Die Anfrage läuft über dein Claude-Konto und braucht etwas von deinem Kontingent.' }),
        el('details', { class: 'lw-hilfe-details' }, [el('summary', { text: 'Ganze Anfrage zeigen (mit der festen Anweisung)' }), el('pre', { class: 'lw-hilfe-text', 'data-hilfe': 'auftrag', text: def.auftrag })]),
        status
      ]);
      var dlg = ui.dialog({
        titel: def.titel, breite: 600, inhalt: inhalt,
        knoepfe: [
          { text: 'Abbrechen', art: 'ghost' },
          { text: 'An Claude senden', art: 'haupt', id: 'senden', aktion: function () { los(); return false; } }
        ],
        beimSchliessen: function () {
          if (laeuft) laeuft.abort();
          if (!fertig) { fertig = true; nein(fehler('abgebrochen', 'Abgebrochen. Es wurde nichts übernommen.')); }
        }
      });
      var knopf = dlg.fuss.querySelector('[data-knopf="senden"]');
      function sperre(an) { if (an) knopf.setAttribute('aria-disabled', 'true'); else knopf.removeAttribute('aria-disabled'); }
      function los() {
        if (laeuft || fertig || knopf.getAttribute('aria-disabled') === 'true') return;
        laeuft = typeof AbortController === 'function' ? new AbortController() : null;
        sperre(true);
        status.className = 'lw-text-leise';
        status.textContent = 'Claude denkt nach … Das kann bis zu einer Minute dauern.';
        frage(def.auftrag, { stufe: def.stufe, json: def.json, schweiz: def.schweiz, neu: def.neu, signal: laeuft ? laeuft.signal : null }).then(function (r) {
          laeuft = null;
          if (fertig) return;
          fertig = true; dlg.schliessen(); ok(r);
        }, function (f) {
          laeuft = null;
          if (fertig) return;
          status.className = 'lw-fehlertext';
          status.textContent = f.meldung;
          if (f.dauerhaft || f.code === 'aus' || f.code === 'nicht_da') return;   // Knopf bleibt gesperrt
          knopf.lastChild.nodeValue = 'Noch einmal senden';
          sperre(false);
        });
      }
    });
  };

  /* ---------- Schalter: Claude-Hilfen ein oder aus ---------- */
  LW.befehl('hilfe.schalter', {
    titel: 'Claude-Hilfen ein- oder ausschalten',
    aktiv: function () { return LW.zustand.modus === 'bearbeiten' ? true : G.modus; },
    ausfuehren: function () {
      var c = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-hilfe': 'schalter' });
      c.checked = !aus; c.disabled = fest;
      var stand = el('p', { class: 'lw-text-leise', 'data-hilfe': 'stand', role: 'status' });
      function zeige() { stand.textContent = H.da() ? 'Stand: Claude ist verfügbar.' : 'Stand: ' + H.grund(); }
      c.addEventListener('change', function () { if (c.checked) H.einschalten(); else H.abschalten(); zeige(); });
      zeige();
      ui.dialog({ titel: 'Claude-Hilfen', breite: 520,
        inhalt: el('div', { class: 'lw-feldgruppe' }, [
          el('label', { class: 'lw-schalter-zeile' }, [c, 'Grammatik, Synonyme und Übersetzen mit Claude erlauben']),
          el('p', { class: 'lw-text-leise', text: 'Diese drei Hilfen senden Text an Claude (Anthropic). Vor jeder Anfrage siehst du den Text und musst das Senden bestätigen. Rechtschreibung, Silbentrennung, Lesbarkeit und Autokorrektur laufen ohne Claude und ohne Internet.' }),
          stand]),
        knoepfe: [{ text: 'Schliessen', art: 'ghost' }] });
      return true;
    }
  });
})();
