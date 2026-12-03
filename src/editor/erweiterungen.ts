// Editor-Konfiguration an einer Stelle – App und Tests benutzen genau dieselbe.
import type { Extensions } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import { Placeholder } from "@tiptap/extensions";
import { Markdown } from "@tiptap/markdown";
import { SichererCodeBlock } from "./codeBlock";
import { Kaesten } from "./kaesten";
import { KeineGeerbteFormatierung, SicheresFett, SicheresKursiv } from "./formatierung";
import { Wortvorschlag } from "./wortvorschlag";
import { KopfzelleMitFarbe, TabelleMitBreiten, ZelleMitFarbe } from "./tabelle";
import { BildMitAssets, Dateiablage } from "./dateiablage";
import { TabBleibtImEditor } from "./tabBleibt";

export function editorErweiterungen(): Extensions {
  return [
    // Unterstreichen aus: Markdown kennt es nicht, und "++" würde "C++ und i++" zerstören
    StarterKit.configure({ underline: false, codeBlock: false, bold: false, italic: false, link: { openOnClick: false, autolink: true } }),
    // eigene Fett/Kursiv-Regeln: "3 * 4 * 5" bleibt normaler Text (siehe formatierung.ts)
    SicheresFett,
    SicheresKursiv,
    KeineGeerbteFormatierung,
    SichererCodeBlock,
    TaskList,
    TaskItem.configure({ nested: true }),
    // Tabelle selbst mit ziehbaren Spaltenbreiten (gespeichert als Kommentar über der Tabelle, tabelle.ts)
    TableKit.configure({ table: false, tableCell: false, tableHeader: false }),
    TabelleMitBreiten,
    ZelleMitFarbe,
    KopfzelleMitFarbe,
    BildMitAssets,
    Dateiablage,
    Placeholder.configure({
      placeholder: ({ node }) => (node.type.name === "heading" ? "Überschrift" : "Schreib los … oder tippe / für Blöcke"),
    }),
    Markdown.configure({ indentation: { style: "space", size: 2 } }),
    Kaesten,
    Wortvorschlag,
    TabBleibtImEditor,
  ];
}
