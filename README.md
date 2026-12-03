# Blockbuch

Notiz- und Lern-App für den **Blockunterricht an der Berufsschule**, gebaut während der Ausbildung zum
Fachinformatiker für Anwendungsentwicklung.

Mitschreiben per Tastatur wie in Word, Ordner pro Lernfeld und Fach wie in Apple Notizen, PDFs und
animierte Grafiken direkt in der Notiz. Dazu Karteikarten, ein Lernplan bis zur nächsten
Leistungskontrolle und Hilfen bei Lese-Rechtschreib-Schwäche. **Claude** kann alle Notizen lesen und
ergänzen, damit sich aus der Mitschrift später gut lernen lässt.

> Status: Mitschreiben (Phase 1) und Lernen (Karteikarten, LK-Planer, Export) sind fertig und laufen im
> Alltag. Ideen für danach stehen in [PLAN.md](PLAN.md).

## Idee: Das Dateisystem ist die Schnittstelle

Alle Notizen sind normale **Markdown-Dateien** in `~/Schule`. Es gibt keine Datenbank und kein
eigenes Dateiformat.

```
~/Schule/
  LF1/ … LF5/                       ← Lernfelder (Namen genau so, wie du sie anlegst)
    2026-10-08-Netzwerktopologien.md
    Unicode/                        ← Unterordner (eine Ebene), mit eigenen Notizen und assets/
    assets/
      netzwerk.html                 ← animierte Grafik
      Arbeitsblatt.pdf
      Arbeitsblatt.txt              ← PDF-Text, damit Claude ihn lesen kann
  Deutsch/  Mathe-IT/  …            ← Fächer
  Claude/
    CLAUDE.md                       ← Regeln für Claude
    ueber-mich.md                   ← dein Profil (wird nie überschrieben)
  .claude/commands/                 ← Befehle wie /aufbereiten, /karten
  .blockbuch/                       ← Lernstand der Karteikarten, eingetragene LKs (JSON)
  .git/                             ← automatische Sicherungen
```

Dadurch kann Claude (Claude Code oder claude.ai-Projekte mit Ordnerfreigabe) direkt mit den Dateien
arbeiten. Blockbuch zeigt Änderungen von außen sofort an.

## Funktionen

**Schreiben**
- Editor mit Überschriften, Listen, Checklisten, Tabellen (Leiste zum Einfügen/Löschen von Zeilen und
  Spalten, Spaltenbreite per Maus ziehbar, Zellen verbinden und farbig hervorheben) und
  Code-Blöcken mit Syntax-Hervorhebung
- `/`-Menü zum Einfügen von Blöcken und Formatieren, alles auch ohne Maus bedienbar
- Eingebaute Hilfe (⌘ß, Menü „Hilfe“ oder „?“ in der Ordner-Leiste)
- Kästen: `[!merke]`, `[!tipp]`, `[!achtung]`, `[!karten]` und `[!claude]` (Claude-Kasten, nur auf Wunsch –
  sonst ergänzt Claude im Stil der Notiz) –
  per Klick aufs Etikett (oder ⌥⌘↩) ein- und ausklappbar, `> [!claude]-` startet eingeklappt
- Schnellmarker im Unterricht: ⇧⌘U ❓ (nicht verstanden) und ⇧⌘L 🙋 (später nachfragen)
- Markdown aus claude.ai einfügen: wird formatiert übernommen

**Hilfen beim Schreiben (auch bei LRS)**
- Rechtschreibprüfung beim Tippen (rote Unterstreichung, Vorschläge per Rechtsklick)
- Wortvorschläge: nach 3 Buchstaben erscheint grau das passende Fachwort aus den eigenen Notizen und
  PDFs, Tab übernimmt es – auch bei Tippfehlern (`Primer` → `Primärschlüssel`)
- `/rechtschreibung`: Claude korrigiert nur die Schreibweise der Mitschrift und zeigt die Änderungen
- Ansicht vergrößern mit ⌘+ / ⌘−, breiterer Text bei eingeklappter Ordner-Leiste

**Dateien**
- Bilder, Screenshots und iPhone-Fotos (HEIC wird automatisch umgewandelt) per Drag & Drop oder ⌘V
- PDFs direkt in der Notiz (pdf.js): immer eine ganze Seite sichtbar, blättern mit ‹ › oder alle Seiten
  untereinander. Der Text wird im Hintergrund für Claude als `.txt` abgelegt
- Animierte HTML-Grafiken als lebendige Blöcke, z. B. Artefakte aus claude.ai

**Sicher und robust**
- Speichert automatisch und atomar. Bei gleichzeitigen Änderungen (du und Claude) entsteht eine
  Konfliktkopie, es geht nichts verloren
- Git-Sicherung beim Start, alle 5 Minuten, beim Beenden und mit ⌘S, mit Versionsverlauf über ⇧⌘H
- Grafiken laufen in einer Sandbox: kein Netzwerk, kein Zugriff auf die App, Start erst per Klick

**Lernen**
- Karteikarten aus den `[!karten]`-Kästen (`Frage :: Antwort`, z. B. von Claude mit `/karten`), verteiltes
  Wiederholen wie bei Anki: 1 Nochmal · 2 Schwer · 3 Gut · 4 Leicht; Vorlesen per 🔊. Übersicht mit
  Stapeln (Ordner → Notiz → Gruppe = Kastentitel `> [!karten] Protokolle`), „Frei üben“ und „Schwierige“
  ohne Einfluss auf den Plan
- Fällige Karten als Zahl neben jedem Ordner; Lernstand in `~/Schule/.blockbuch/lernstand.json`
- LK-Planer: Leistungskontrollen eintragen, Blockbuch verteilt den Stoff bis zum Vortag (Notizen,
  Karteikarten, Wiederholung); `/lk` lässt Claude eine Probe-LK mit eingeklappten Lösungen schreiben

**Ordnen und Exportieren**
- Unterordner in Lernfeldern und Fächern (z. B. `LF5/Unicode`), Notizen per Drag & Drop auf einen
  Ordner oder per Rechtsklick verschieben – Bilder und PDFs wandern mit
- Drucken oder als PDF sichern (⌘P), ein ganzer Ordner als ein Dokument mit Deckblatt (Lernskript);
  PDF-Arbeitsblätter werden als Seiten mitgedruckt, Kästen aufgeklappt

**Finden**
- Volltextsuche mit ⌘K, die Umlaute toleriert (`ueber` findet `über`) und Tippfehler verzeiht
  (`Primerschlüsel` findet `Primärschlüssel`)
- Filter wie `lf2` oder `#tag`, auch die Marker ❓ und 🙋 sind suchbar

## Tastenkürzel

| Kürzel | Aktion |
| --- | --- |
| ⌘N | Neue Notiz |
| ⌘K | Suchen |
| ⌘S | Jetzt sichern |
| ⌘P | Drucken / als PDF sichern |
| ⇧⌘K | Karteikarten: Übersicht, ↩ Lernen · F Frei üben · S Schwierige (Leertaste: Antwort, 1–4: bewerten) |
| ⇧⌘P | LK-Planer |
| ⇧⌘H | Versionen der Notiz |
| ⌥⌘S | Ordner-Leiste ein/aus |
| ⇧⌘U / ⇧⌘L | Marker ❓ / 🙋 |
| ⌥⌘L | Sprache eines Code-Blocks |
| `/` | Block einfügen |
| Tab / Esc | Wortvorschlag übernehmen / ausblenden |
| ⌥⌘↩ | Kasten ein- und ausklappen |
| ⌥⌘↓ / ⌥⌘→ | In Tabellen: Zeile darunter / Spalte rechts einfügen (↑ / ← davor) |
| ⌘ß | Hilfe mit allen Kürzeln, Kästen und Claude-Befehlen (die Taste mit dem „?“) |
| Rechtsklick | Notiz: umbenennen, verschieben, drucken, löschen · Ordner: Unterordner, LK eintragen, Karten lernen, als PDF, löschen |
| ⌘+ / ⌘− / ⌘0 | Ansicht vergrößern / verkleinern / zurücksetzen |
| ← → ↑ ↓ | Zwischen Ordnern, Notizen und Editor wechseln |
| Tab / ⇧Tab | Ordner → Notizen → Editor; im Editor rückt Tab Listen ein, springt in Tabellen weiter, Esc führt zurück |

## Claude

### So arbeitet Claude in den Notizen

Die Regeln stehen in `~/Schule/Claude/CLAUDE.md` (legt Blockbuch an und hält sie aktuell, solange du
sie nicht selbst änderst):

- **Deine Mitschrift bleibt, wie sie ist.** Claude fügt nur neue Zeilen ein und schreibt nie eine Notiz
  komplett neu. Was schon dasteht, ändert es nicht, auch nicht die Rechtschreibung (außer mit
  `/rechtschreibung`).
- **Ergänzungen im Stil der Notiz:** Claude schreibt so wie du, zum Beispiel als Unterpunkt unter einem
  ❓. Den orangen `[!claude]`-Kasten gibt es nur, wenn du darum bittest.
- Karteikarten hängt Claude an den `[!karten]`-Kasten an, vorhandene Karten bleiben unverändert (der
  Lernstand hängt an der Frage).
- Den Lernstand und die eingetragenen LKs in `.blockbuch/` liest Claude nur, zum Beispiel für `/lk`.

### Befehle

In `~/Schule` legt Blockbuch Vorlagen für Claude an:

| Befehl | Was Claude macht |
| --- | --- |
| `/aufbereiten` | Mitschrift nach dem Unterricht aufbereiten: Marker klären, Lücken füllen. Deine Mitschrift bleibt unverändert |
| `/karten` | Karteikarten aus einer Notiz erstellen (Active Recall) |
| `/luecken` | Wissenslücken in einem Lernfeld finden: Was fehlt in den Notizen? |
| `/korrigieren` | Antworten auf Übungsfragen bewerten wie die IHK, mit Teilpunkten |
| `/woche` | Wochenrückblick: Berichtsheft-Text, offene Fragen, Lernaufträge |
| `/grafik` | Animierte, interaktive Grafik bauen und in die Notiz einfügen |
| `/lk` | Probe-LK zur nächsten eingetragenen Leistungskontrolle, Lösungen eingeklappt |
| `/rechtschreibung` | Nur die Rechtschreibung der Mitschrift korrigieren (Hilfe bei LRS), mit Liste der Änderungen |

## Technik

- [Tauri 2](https://tauri.app) (Rust) + React 19 + TypeScript + Vite
- [TipTap 3](https://tiptap.dev) als Editor, Markdown über `@tiptap/markdown`
- [pdf.js](https://mozilla.github.io/pdf.js/) zum Anzeigen, PDFKit (macOS) für die Texterkennung
- Git als Sicherung, `notify` für Live-Änderungen, eigenes `grafik://`-Protokoll mit strenger CSP

Blockbuch läuft derzeit **nur auf macOS**, weil es PDFKit, `sips` und den macOS-Papierkorb nutzt.

## Selbst bauen

Voraussetzungen: macOS, [Node.js](https://nodejs.org) ≥ 20, [Rust](https://rustup.rs) und die
Xcode-Befehlszeilenwerkzeuge (`xcode-select --install`, liefert auch Git für die Sicherungen).

```bash
git clone https://github.com/Waschdachs-Git/blockbuch.git
cd blockbuch
npm install
```

| Befehl | Zweck |
| --- | --- |
| `npm run tauri dev` | Entwicklungsversion mit Live-Neuladen starten |
| `npm run app` | Fertige App bauen und nach `~/Applications` installieren |
| `npm test` | Frontend-Tests (Vitest) |
| `cd src-tauri && cargo test` | Rust-Tests |

Es darf immer nur eine Blockbuch-Instanz laufen (Entwicklung oder App), weil beide `~/Schule`
verwenden.

## Lizenz

[MIT](LICENSE) – du darfst den Code frei verwenden, ändern und weitergeben, solange der
Lizenzhinweis erhalten bleibt.
