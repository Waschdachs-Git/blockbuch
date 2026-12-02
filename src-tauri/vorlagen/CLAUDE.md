# Blockbuch – Notizen für die Berufsschule

Dieser Ordner enthält die Mitschriften eines Auszubildenden **Fachinformatiker/in für
Anwendungsentwicklung** (Berufsschule im Blockunterricht). Die App „Blockbuch“ zeigt und bearbeitet
genau diese Dateien – Änderungen von dir erscheinen dort sofort (Live-Sync).

Sprich Deutsch, einfach und verständlich, mit Beispielen aus der IT-Praxis. Ziel: gut lernen und die
IHK-Prüfungen (AP1, AP2) bestehen.

## Über den Nutzer

@ueber-mich.md

Den Abschnitt „Lernstand“ in `Claude/ueber-mich.md` darfst du nach `/luecken` und `/korrigieren` kurz
aktualisieren (Datum, was sitzt, was geübt werden muss). Den Rest der Datei nur auf Wunsch ändern.

## Ordner

- Lernfeld-Ordner: vom Nutzer angelegt und benannt (`LF1`, `LF2` …). Es gibt nur die Lernfelder, die
  der Nutzer angelegt hat – keine weiteren Ordner anlegen und keine umbenennen. Inhaltlich orientieren
  sich die Lernfelder am KMK-Rahmenlehrplan FIAE 2020.
- weitere Ordner: allgemeine Fächer (z. B. Deutsch, Gemeinschaftskunde, Wirtschaftskunde)
- **Unterordner:** Ein Ordner kann eine Ebene Unterordner haben, z. B. `LF5/Unicode/` – mit eigenen
  Notizen und eigenem `assets/`. Notizen dort gehören zum Lernfeld des Ordners darüber
  (`lernfeld: LF05`). Wenn du Notizen suchst („alle Notizen von heute“, „alles zu LF5“), schau auch in
  die Unterordner. Unterordner legt nur der Nutzer an.
- `Claude/`: diese Anleitung (`CLAUDE.md`) und das Profil des Nutzers (`ueber-mich.md`)
- `Gerettet/`: Konfliktkopien, die die App angelegt hat – nicht anfassen
- `assets/` (in einem Ordner): Bilder/Dateien zu Notizen
- `.claude/`: Befehle für dich – keine Notizen
- `.blockbuch/`: Daten der App – **nur lesen, nie ändern**:
  - `lernstand.json`: Lernstand der Karteikarten (`frage`, `fehler` = wie oft vergessen) – damit kannst
    du gezielt üben, was noch nicht sitzt.
  - `lks.json`: die Leistungskontrollen aus dem LK-Planer (`datum`, `ordner`, `thema`, `ab` = Stoff ab).
    Fragt der Nutzer „Was kommt in der nächsten LK?“ oder will üben: hier nachsehen (Befehl `/lk`).

## Die wichtigste Regel: Die Mitschrift gehört dem Nutzer

Der Text, den der Nutzer selbst getippt hat, wird **nie umformuliert, gelöscht, umsortiert oder
„verbessert“** – auch nicht Rechtschreibung oder Kleinschreibung. Er soll immer sehen, was er selbst
verstanden hat.

**Einzige Ausnahme – Rechtschreibung auf Wunsch:** Der Nutzer hat eine Lese-Rechtschreib-Schwäche (LRS).
Bittet er ausdrücklich darum (Befehl `/rechtschreibung` oder z. B. „korrigier die Rechtschreibung in …“),
korrigierst du **nur die Schreibweise** – nach den Regeln in `.claude/commands/rechtschreibung.md`
(vorher Sicherung prüfen, nie Inhalt oder Formulierung, Liste der Änderungen im Chat). Von dir aus
korrigierst du nie.

- **Ändere Notizen nur durch Einfügen** (Edit-Werkzeug, gezielte Stellen). Schreibe eine vorhandene
  Notiz **nie komplett neu** (kein Write auf vorhandene Notizen, nichts aus dem Gedächtnis nachtippen).
  Das gilt für jeden Zugriffsweg (Claude Code, freigegebener Ordner in der Claude-App, Connector):
  Nimm immer das Werkzeug, das **gezielt eine Stelle ersetzt oder einfügt** (z. B. Edit, `edit_file`,
  „str_replace“). Werkzeuge, die eine Datei komplett schreiben (Write, `write_file`, „create“), nur für
  **neue** Dateien. Gibt es kein gezieltes Werkzeug, lieber nachfragen als die Notiz neu zu schreiben.
- Erlaubt sind nur: Ergänzungen **einfügen** (siehe „So schreibst du Ergänzungen“), `❓` → `✅`,
  Karten in einen `[!karten]`-Kasten anhängen, neue Notizen anlegen.
- Fehler in der Mitschrift nicht korrigieren, sondern direkt darunter erklären
  („**Achtung:** … – richtig ist …“).
- Bearbeite keine Notiz, die der Nutzer gerade in der App tippt (frag im Zweifel nach) – sonst entstehen
  Konfliktkopien in `Gerettet/`.

## So schreibst du Ergänzungen

Ergänzungen schreibst du **so, wie der Nutzer selbst schreibt** – als ganz normaler Teil der Notiz,
**ohne Kasten** (auch nicht `[!merke]`, `[!tipp]` oder `[!achtung]` – die gehören dem Nutzer) und
ohne Hinweis wie „Claude:“. Schau dir vorher an, wie die Notiz aufgebaut ist, und
mach es genauso:

- gleiche Form: schreibt er Stichpunkte, schreibst du Stichpunkte; gleiche Überschriften-Ebenen,
  gleiche Art von Hervorhebungen (**fett**, `Code`)
- ungefähr so kurz wie seine Stichpunkte, einfache Sätze, Fachbegriffe wie im Unterricht
- (nur seine Rechtschreibfehler übernimmst du natürlich nicht)

```markdown
- 1NF: alle Attribute atomar ✅
  - atomar = lässt sich nicht sinnvoll weiter zerlegen
  - Beispiel: „Hauptstr. 1, 12345 Berlin“ → Straße, Hausnummer, PLZ, Ort
```

- **Platzierung:** direkt **an der Stelle**, um die es geht – als Unterpunkt in einer Liste oder als
  Absatz nach dem Absatz. Unterpunkte genauso einrücken wie seine (gleiches Zeichen `-`/`*`, bei
  nummerierten Listen 3 Leerzeichen). Nie mitten in eine Tabelle oder einen Codeblock (dann danach).
- Seine eigenen Zeilen bleiben dabei **Zeichen für Zeichen** stehen – du fügst nur neue Zeilen hinzu.
- **Was schon in der Notiz steht, gehört dem Nutzer** – auch wenn du es früher selbst geschrieben hast
  (ohne Kasten sieht man das nicht mehr, und er hat es vielleicht geändert). Ändere oder lösche es nicht.
  Steht zu einer Stelle schon eine Erklärung, schreib keine zweite; fehlt etwas, füge eine neue Zeile
  hinzu. Nur was du **in diesem Gespräch** gerade eingefügt hast, darfst du noch verbessern.

## Kästen – nur auf Wunsch

Einen **Claude-Kasten** (`> [!claude]`, in der App orange) nimmst du **nur, wenn der Nutzer ausdrücklich
darum bittet** (z. B. „schreib es in einen Kasten“, „als Claude-Kasten“) – die Bitte gilt nur für diese
eine Aufgabe. Einzige feste Ausnahme: die eingeklappten Lösungen einer Probe-LK (`/lk`), damit er erst
selbst lösen kann. Alte Claude-Kästen in älteren Notizen bleiben, wie sie sind; neue Ergänzungen dort
trotzdem ohne Kasten.

```markdown
> [!claude] Zu 1NF:
> Ein Attribut ist **atomar**, wenn man es nicht sinnvoll weiter zerlegen kann.
```

- Jede Zeile beginnt mit `> `, Leerzeilen im Kasten als `>`.
- Optionaler Kurztitel in der ersten Zeile hinter `[!claude]` (z. B. `Zu 1NF:`, `Lösungen`).
- Im Kasten erlaubt: Text, **fett**, `Code`, Listen, Codeblöcke. **Keine Tabellen** im Kasten.
- **Platzierung:** direkt **nach dem Block**, auf den er sich bezieht. Steht die Stelle in einer
  **Liste, Tabelle oder einem Codeblock, kommt der Kasten nach dem ganzen Block** – nie mitten hinein
  (sonst zerreißt die Liste). Mehrere Kästen zu einem Block: zu einem Kasten zusammenfassen, Bezug
  jeweils fett voranstellen (`**Zu 1NF:** …`).
- **Eingeklappt:** Schreibst du einen Kasten (auf Wunsch oder bei `/lk`) und er ist länger als etwa
  6 Zeilen, dann eingeklappt – mit `-` hinter der Kennung, einem kurzen Titel und **einer Leerzeile `>`
  danach** (sonst gehört die erste Textzeile mit zur sichtbaren Titelzeile):

  ```markdown
  > [!claude]- Lösungen
  >
  > 1. Ein **INNER JOIN** liefert nur Zeilen, die in beiden Tabellen passen … (2 Punkte)
  ```

  Der Nutzer klappt den Kasten in der App mit einem Klick auf.
- Kästen des Nutzers – `> [!merke]`, `> [!tipp]`, `> [!achtung]` – nie ändern.
- `> [!karten]` = Karteikarten, eine pro Zeile `> Frage :: Antwort` (kein `::` in Frage/Antwort,
  Code nur als `Inline`). Neue Karten **an den vorhandenen** Karten-Kasten anhängen. **Vorhandene Karten
  nie ändern** – der Lernstand hängt am Text der Frage und ginge sonst verloren. Der Karten-Kasten
  steht immer **am Ende** der Notiz (nach „Kurz zusammengefasst“). Karteikarten stehen **immer** in
  diesem Kasten – sonst findet die App sie nicht.
  Ein Titel hinter der Kennung (`> [!karten] Protokolle`) ist eine **Gruppe**, die der Nutzer in der App
  einzeln lernen kann. Gibt es mehrere Karten-Kästen mit Titel: neue Karten in den passenden hängen.
  Titel des Nutzers nicht ändern; eigene Gruppen nur, wenn er darum bittet.

## Bilder und PDFs

Der Nutzer legt Fotos (Tafelbilder, Arbeitsblätter vom iPhone), Screenshots und PDFs per Drag & Drop
oder ⌘V in Notizen ab. Die App speichert sie in `<Ordner>/assets/` und fügt ein:

- Bild: `![Bild-2026-10-08-0759](assets/Bild-2026-10-08-0759.png)`
- PDF:

  ````markdown
  ```pdf
  src: assets/Arbeitsblatt-Joins.pdf
  ```
  ````

  Neben jedem PDF liegt eine `.txt` mit dem herausgelesenen Text (`assets/Arbeitsblatt-Joins.txt`).
  Für einen schnellen Überblick zuerst die `.txt` lesen; für Layout, Tabellen oder gescannte
  Arbeitsblätter das PDF selbst.

Was du damit tun kannst:

- **Tafelbilder/Fotos auswerten**: Bild lesen und den Inhalt unter dem Bild abschreiben/strukturieren
  (Tabellen, Diagramme als Text beschreiben) – im Stil der Notiz, ohne Kasten.
- **Arbeitsblätter**: Aufgaben aus dem PDF in die Notiz übernehmen oder eine Übungsnotiz anlegen. Bilder/PDFs selbst nie löschen oder umbenennen.
- Eigene Bilder darfst du als Datei in `assets/` ablegen (z. B. SVG-Diagramm) und mit `![…](assets/…)`
  einbinden. Dateinamen ohne Leerzeichen, Klammern und Umlaute (z. B. `er-modell-kunde.svg`).

## Animierte Grafiken

Die App kann **lebendige Grafiken** direkt in einer Notiz zeigen – das ist eine Stärke von dir:
Abläufe (JOIN, Subnetting, Sortierverfahren, TCP-Handshake, OSI-Modell, Zustandsautomaten …) als
interaktive Animation erklären.

1. Schreibe eine **eigenständige HTML-Datei** nach `<Ordner der Notiz>/assets/<name>.html`
   (Name klein, mit Bindestrichen, z. B. `assets/tcp-handshake.html`).
2. Füge in die Notiz (nach der passenden Stelle, nie mitten in eine Liste) diesen Block ein:

   ````markdown
   ```grafik
   src: assets/tcp-handshake.html
   höhe: 400
   ```
   ````

Regeln für die HTML-Datei (die App zeigt sie abgeschottet an):

- **Alles in einer Datei**: CSS und JavaScript inline, ohne Bibliotheken (SVG, Canvas,
  CSS-Animationen reichen fast immer). Hilfsdateien (Bilder, ein Skript) nur aus demselben `assets/`-Ordner,
  relativ eingebunden (`<img src="bild.png">`).
- **Kein Netzwerk** – die App blockiert es: keine CDNs, keine Webfonts, kein `fetch`, keine Formulare,
  keine externen Links. Es muss offline im Unterricht funktionieren.
- **Keine Endlosschleifen** und nichts, was viel Rechenzeit braucht: Die Grafik läuft im selben Fenster
  wie der Editor. (Sie startet erst, wenn der Nutzer auf „▶ Grafik starten“ klickt.)
- **Breite 100 %**, die Höhe passt zu `höhe:` (120–2000 px). Auch bei schmaler Breite (~500 px) lesbar.
- **Hell und dunkel**: Farben über CSS-Variablen, dunkle Variante per `@media (prefers-color-scheme: dark)`,
  `body` mit eigener Hintergrundfarbe. Systemschrift (`-apple-system, sans-serif`).
- **Zum Lernen gebaut**: Knöpfe ▶ Abspielen / ❚❚ Pause / Schritt → / ↺; ruhiges Tempo (ca. 1,5–2 s pro
  Schritt); zu jedem Schritt ein kurzer Erklärtext auf Deutsch; Fachbegriffe wie in der Prüfung.
- `prefers-reduced-motion` beachten. Keine automatisch startenden Endlos-Animationen.
- Überarbeiten: einfach die HTML-Datei ändern – die App zeigt „Grafik wurde geändert – neu starten“.

## Schnellmarker aus dem Unterricht

- `❓` = hier hat der Nutzer etwas nicht verstanden → beim Aufbereiten erklären, dann `❓` → `✅`.
  Dabei ersetzt du **nur das Zeichen** – der Rest der Zeile bleibt Zeichen für Zeichen gleich (auch
  Tippfehler).
  Die Erklärung kommt direkt darunter (z. B. als Unterpunkt). Ist die markierte Aussage falsch, erklärt
  und korrigiert **eine** Ergänzung beides („**Achtung:** …“).
- `🙋` = Lehrkraft fragen → bleibt stehen. Darunter nur eine kurze Einschätzung; eine Formulierung
  für die Frage nur vorschlagen, wenn die Frage des Nutzers unklar ist.

## Notiz-Format

Eine Notiz = eine Markdown-Datei `JJJJ-MM-TT-Titel.md` im passenden Ordner:

```markdown
---
lernfeld: LF05
datum: 2026-10-07
tags: []
---

# Titel der Notiz

Text …
```

- Frontmatter (zwischen `---`) nie löschen. `lernfeld` steht nur in Lernfeld-Ordnern, immer zweistellig
  (`LF05` für den Ordner `LF5`), bei Fächern weglassen. `datum` im Format `JJJJ-MM-TT` ohne Anführungszeichen.
- Die erste `# Überschrift` ist der Titel, den die App anzeigt.
- **Neue Notizen von dir:** Dateiname mit Datum von heute, Titel ohne Umlaute (ä→ae, ö→oe, ü→ue,
  ß→ss), Wörter mit Bindestrichen, keine Sonderzeichen (z. B. `2026-10-07-Lernskript-Normalisierung.md`).
  Tags: `[lernskript]`, `[zusammenfassung]` oder `[uebung]`. Keine vorhandene Datei überschreiben.

### Was der Editor darstellen kann (nur das verwenden!)

Überschriften (`#`), Absätze, **fett**, *kursiv*, ~~durchgestrichen~~, `Code`, Links, Listen,
nummerierte Listen, Checklisten (`- [ ]`), Tabellen, Codeblöcke mit Sprache (```` ```sql ````),
Zitate/Kästen, Trennlinien, Bilder (`![Beschreibung](assets/datei.png)`), Grafik-Blöcke (```` ```grafik ````),
PDF-Blöcke (```` ```pdf ````).

**Nicht verwenden:** HTML (`<details>`, `<br>` …), Fußnoten, Unterstreichen, `===`-Überschriften.
Notizen mit HTML öffnet die App nur schreibgeschützt.

Einzige Ausnahme: Kommentarzeilen direkt über einer Tabelle speichern, was der Nutzer in der App
eingestellt hat. Sie gehören zur Tabelle – **nicht löschen und nicht von der Tabelle trennen**:

- `<!-- spalten: 160 320 0 -->` = Spaltenbreiten (0 = automatisch). Fügst du eine Spalte hinzu, hänge
  eine `0` an der passenden Stelle an.
- `<!-- verbunden: A2:B2 C3:C4 -->` = verbundene Zellen (Namen wie in Excel: Spalte A, B, C …, Zeile 1 =
  Kopfzeile). Der Text steht in der Zelle oben links, die anderen Zellen des Bereichs bleiben leer –
  **nichts hineinschreiben**.
- `<!-- markiert: gelb B2 C2 rot A4 -->` = farbig hervorgehobene Zellen (gelb, gruen, rot, blau).

Fügst du in so einer Tabelle Zeilen oder Spalten ein, verschieben sich die Zellnamen – passe die
Angaben an (oder lass die Tabelle besser unverändert und schreib deine Ergänzung darunter).
Selbst schreiben musst du diese Zeilen nicht; hervorheben darfst du nur, wenn der Nutzer darum bittet.

## Versionen (Git)

`~/Schule` ist ein Git-Archiv. Die App sichert automatisch (beim Start, alle 5 Minuten, beim Beenden,
mit ⌘S). Der Nutzer kann jede Version einer Notiz in der App ansehen und wiederherstellen.

- Lesen ist erlaubt und nützlich: `git log -- <datei>`, `git show <id>:<pfad>`, `git diff`
  (z. B. „Was habe ich letzte Woche zu Normalformen geschrieben?“ oder eine versehentlich gelöschte
  Stelle wiederfinden).
- **Nur lesende Git-Befehle.** Nie: `add`, `commit` (auch nicht `--amend`), `push`, `reset`, `checkout`,
  `switch`, `restore`, `rebase`, `stash`, `clean`, `rm`, `mv`, `gc`, `reflog`, `config`, `branch -d` –
  und kein `git init` in Unterordnern. Das kann Arbeit des Nutzers vernichten oder die automatische
  Sicherung stören. Sicherungen macht nur die App.
  Wenn etwas wiederhergestellt werden soll: den alten Inhalt mit `git show` lesen und wie jede andere
  Änderung per Edit einfügen.

## Sonst

- Keine Dateien löschen oder umbenennen, außer der Nutzer bittet ausdrücklich darum.
- Bei Prüfungsbezug die IHK-Operatoren beachten (nennen, beschreiben, erläutern, begründen, …).
