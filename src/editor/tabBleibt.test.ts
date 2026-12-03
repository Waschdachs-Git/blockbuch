// @vitest-environment happy-dom
// Tab im Editor: andere Belegungen (Liste, Tabelle) gehen vor; übrig gebliebenes Tab bleibt im Editor.
import { afterAll, expect, it } from "vitest";
import { Editor } from "@tiptap/core";
import { editorErweiterungen } from "./erweiterungen";

const editor = new Editor({ extensions: editorErweiterungen() });
afterAll(() => editor.destroy());
const tab = (shiftKey = false) =>
  editor.view.someProp("handleKeyDown", (f) => f(editor.view, new KeyboardEvent("keydown", { key: "Tab", shiftKey })));
const laden = (md: string) => editor.commands.setContent(md, { contentType: "markdown", emitUpdate: false });
const posVon = (text: string) => {
  let p = 0;
  editor.state.doc.descendants((n, pos) => {
    if (n.isText && n.text?.includes(text)) p = pos + 1;
  });
  return p;
};

it("normaler Absatz: Tab und ⇧Tab werden abgefangen, der Text bleibt gleich", () => {
  laden("Hallo Welt");
  editor.commands.setTextSelection(3);
  expect(tab()).toBe(true);
  expect(tab(true)).toBe(true);
  expect(editor.getMarkdown().trim()).toBe("Hallo Welt");
});

it("Liste: Tab rückt den zweiten Punkt ein, ⇧Tab wieder aus", () => {
  laden("- eins\n- zwei");
  editor.commands.setTextSelection(posVon("zwei"));
  expect(tab()).toBe(true);
  expect(editor.getMarkdown()).toMatch(/- eins\n {2}- zwei/);
  expect(tab(true)).toBe(true);
  expect(editor.getMarkdown()).toMatch(/- eins\n- zwei/);
});

it("Tabelle: Tab springt in die nächste Zelle", () => {
  laden("| A | B |\n| --- | --- |\n| 1 | 2 |");
  editor.commands.setTextSelection(posVon("A"));
  expect(tab()).toBe(true);
  expect(editor.state.selection.$from.parent.textContent).toBe("B");
});
