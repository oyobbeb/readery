// What every document's Markdown goes through, whatever kind of document it is (src/components/shared/Prose.astro
// draws the result). Wiki-only things, the link graph and revision numbering, stay in src/wiki.ts.

// GFM footnotes ([^key]) are how every document cites. Sätteri renders them with an English label hidden from sight;
// here the notes become the visible 참고 자료 section, and the ↩ links are labelled in Korean.
// ponytail: string replace on Sätteri's markup; check after an Astro upgrade (src/wiki.test.ts pins the shape).
export const koreanFootnotes = (html: string) =>
  html
    .replace('<h2 class="sr-only" id="footnote-label">Footnotes</h2>', '<h2 id="footnote-label">참고 자료</h2>')
    .replace(/aria-label="Back to reference (\d+)(?:-(\d+))?"/g, (_, n: string, k?: string) => `aria-label="본문의 각주 ${n}${k ? `(${k}번째)` : ""} 위치로 돌아가기"`);

export type Line = { op: " " | "+" | "-" | "…"; text: string };

// Line diff for reading, not patching: longest common subsequence over non-blank lines (Markdown paragraphs), each
// change kept with one line of context on either side and the rest folded to "…".
// ponytail: O(n·m) table, fine for documents of a few hundred lines; a Myers diff if documents grow to thousands.
export function diffLines(before: string, after: string) {
  const a = before.split("\n").filter((l) => l.trim());
  const b = after.split("\n").filter((l) => l.trim());
  const lcs = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  const all: Line[] = [];
  for (let i = 0, j = 0; i < a.length || j < b.length; ) {
    if (i < a.length && j < b.length && a[i] === b[j]) all.push({ op: " ", text: (j++, a[i++]) });
    else if (i < a.length && (j === b.length || lcs[i + 1][j] >= lcs[i][j + 1])) all.push({ op: "-", text: a[i++] });
    else all.push({ op: "+", text: b[j++] });
  }
  const lines: Line[] = [];
  all.forEach((l, k) => {
    if (all.slice(Math.max(0, k - 1), k + 2).some((n) => n.op !== " ")) lines.push(l);
    else if (lines.at(-1)?.op !== "…") lines.push({ op: "…", text: "" });
  });
  const count = (op: Line["op"]) => all.filter((l) => l.op === op).length;
  return { added: count("+"), removed: count("-"), lines };
}
