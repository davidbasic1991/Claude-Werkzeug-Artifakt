# Lizenzen fremder Vorlagen

Diese Datei gehört zum Projekt. In der Oberfläche der App steht kein Lizenzhinweis.

## Zauberstab (Pixel und Objekte)

Die eigenständigen JavaScript-Bausteine `src/js/59a-zauberstab-pixel.js` und `src/js/59b-zauberstab-objekte.js` sind nach den Algorithmen und Spezifikationen folgender Open-Source-Projekte (beide dual-lizenziert unter **MIT OR Apache-2.0**) in ES5 neu implementiert worden:

### PhotoCraft (Vorlage für `src/js/59a-zauberstab-pixel.js`)
- **Projekt:** PhotoCraft (`https://github.com/storytold/photocraft`)
- **Stand (Commit):** `4c8b12c` (Version `0.23.1`)
- **Lizenz:** Apache-2.0 oder MIT (`MIT OR Apache-2.0`, gewählt: Apache-2.0)
- **Copyright:** Copyright (c) 2026 ArtCraft Team and the PhotoCraft contributors
- **Verwendete Vorlagen:** `crates/engine-core/src/cmd/selection_cmds.rs`, `crates/engine-core/src/cmd/sample_cmds.rs`, `crates/algo/src/selection.rs`, `crates/algo/src/selection/combine_mask.rs`, `crates/algo/src/selection/inverse.rs` sowie zugehörige Tests.

### VectorCraft (Vorlage für `src/js/59b-zauberstab-objekte.js`)
- **Projekt:** VectorCraft (`https://github.com/storytold/vectorcraft`)
- **Stand (Commit):** `ad642cb` (Version `0.25.0`)
- **Lizenz:** Apache-2.0 oder MIT (`MIT OR Apache-2.0`, gewählt: Apache-2.0)
- **Copyright:** Copyright (c) 2026 ArtCraft Team and the VectorCraft contributors
- **Verwendete Vorlagen:** `crates/engine/src/cmd/wand.rs`, `crates/tools/src/xform/wand.rs`, `crates/ui-egui/src/panels/magic_wand.rs`.

### PhotoCraft (Vorlage für `src/js/63f-fuellung-kern.js` und `src/js/63g-farbfenster.js`)
- **Projekt:** PhotoCraft (`https://github.com/storytold/photocraft`)
- **Stand (Commit):** `4c8b12c`
- **Lizenz:** Apache-2.0 oder MIT (`MIT OR Apache-2.0`, gewählt: Apache-2.0)
- **Copyright:** Copyright (c) 2026 ArtCraft Team and the PhotoCraft contributors
- **Verwendete Vorlagen:** `crates/color/src/convert.rs` (RGB/HSB-Umrechnung, Hex-Prüfung), `crates/ui-egui/src/dialogs/color_picker_ui.rs` (Aufbau des Farbfensters).

### Lucide, Symbol `paint-bucket` (Farbeimer im Band «Start», `src/js/05-symbole.js`)
- **Lizenz:** ISC, siehe `docs/LIZENZ-lucide.txt`.

### Apache License 2.0 (Kurzverweis)
Lizenziert unter der Apache License, Version 2.0 (die «Lizenz»); die Verwendung erfolgt im Einklang mit der Lizenz. Der vollständige Lizenztext ist unter `https://www.apache.org/licenses/LICENSE-2.0` abrufbar. Die Bereitstellung erfolgt «wie besehen» ohne Gewährleistung jeglicher Art.
