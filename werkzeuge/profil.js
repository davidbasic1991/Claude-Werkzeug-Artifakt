/* Messhilfe: PF.start(); … tippen …; await PF.stop() → lange Aufgaben + Funktionen mit meister Eigenzeit / Gesamtzeit */
(function () {
  var PF = window.PF = {};
  PF.start = function () {
    PF.lang = [];
    PF.obs = new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { PF.lang.push({ start: Math.round(e.startTime), ms: Math.round(e.duration) }); }); });
    PF.obs.observe({ type: 'longtask', buffered: false });
    PF.prof = window.Profiler ? new Profiler({ sampleInterval: 1, maxBufferSize: 200000 }) : null;
    PF.t0 = performance.now();
    return !!PF.prof;
  };
  PF.stop = async function (n) {
    n = n || 15;
    var t = await (PF.prof ? PF.prof.stop() : null); PF.obs.disconnect();
    var out = { langeAufgaben: PF.lang, dauer: Math.round(performance.now() - PF.t0) };
    if (!t) return out;
    var eigen = {}, gesamt = {}, name = function (f) { var x = t.frames[f]; var r = t.resources[x.resourceId] || ''; return (x.name || '(anonym)') + '@' + String(r).split('/').pop().split('?')[0] + ':' + (x.line || ''); };
    t.samples.forEach(function (s) {
      if (s.stackId == null) return;
      var st = t.stacks[s.stackId], gesehen = {}, erst = true;
      while (st) { var nm = name(st.frameId); if (erst) { eigen[nm] = (eigen[nm] || 0) + 1; erst = false; } if (!gesehen[nm]) { gesamt[nm] = (gesamt[nm] || 0) + 1; gesehen[nm] = 1; } st = st.parentId == null ? null : t.stacks[st.parentId]; }
    });
    var top = function (o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).slice(0, n).map(function (k) { return k + ' ' + o[k]; }); };
    out.proben = t.samples.filter(function (s) { return s.stackId != null; }).length;
    out.eigen = top(eigen); out.gesamt = top(gesamt);
    return out;
  };
})();
