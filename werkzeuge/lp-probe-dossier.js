/* Kleines Probe-Lernpfad-Dossier für Browser-Tests (test-b2.js): exports.studio, exports.oeffnen(page). */
const t = (s) => ({ absaetze: [{ laeufe: s ? [{ text: s }] : [] }] });
const SYM = { quelle: 'dossier', name: 'pencil' };
exports.studio = { meta: { titel: 'Probe LP' }, zonen: [{ id: 'z_teila', titel: 'Teil A' }],
 seiten: [{ id: 'p_start', vorlage: 'kapitel', modus: 'auto', zone: 'z_teila', label: 'Start', bausteine: [
  { id: 'b_kopf', art: 'kopf', props: { text: t('BKU1 | LS 9.99 Probe') } },
  { id: 'b_kq', art: 'kq', props: { text: t('Frage?'), beschriftungen: { kernfrage: t('Kernfrage') }, symbole: { symbol: SYM } } },
  { id: 'b_p', art: 'paragraph', props: { text: t('Text') } },
  { id: 'b_p2', art: 'paragraph', props: { text: t('Zweiter Text') } }] }] };
exports.oeffnen = async (p) => { await p.waitForFunction(()=>window.LW&&LW.lernpfad&&LW.lpEinfuegen&&LW.ablage,null,{timeout:60000});
 await p.evaluate(async (studio)=>{ const d=await LW.lernpfad.ausStudio(studio,{},studio.meta.titel); await LW.ablage.speichern(d); await LW.oeffne(d.id); }, exports.studio); await p.waitForTimeout(1500); };
