// Tab im Editor: Listen ein-/ausrücken, in Tabellen zur nächsten Zelle, im Code einrücken, Wortvorschlag
// übernehmen – das regeln die jeweiligen Erweiterungen. Bleibt Tab übrig (z. B. in einem normalen
// Absatz), passiert nichts: Sonst springt der Fokus aus dem Editor (in der Mac-App aus dem Fenster)
// und der Cursor ist verschwunden. Niedrige Priorität, damit alle anderen Tab-Belegungen vorher dran sind.
import { Extension } from "@tiptap/core";

export const TabBleibtImEditor = Extension.create({
  name: "tabBleibtImEditor",
  priority: 1,
  addKeyboardShortcuts() {
    return {
      Tab: () => true,
      "Shift-Tab": () => true,
    };
  },
});
