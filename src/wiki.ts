// The wiki's link graph. Titles and aliases resolve to slugs; [[제목]] and [[제목|보이는 글]] become anchors that carry
// the target's summary for the hover card; every document learns which documents point at it.
export type Doc = {
  slug: string;
  title: string;
  aliases: string[];
  keywords: string[];
  summary: string;
  draftedBy?: string;
  created: string;
  updated: string;
  body: string;
};

// Front matter values are flat strings; a list is written `[a, b]`.
export const list = (value?: string) =>
  (value ?? "")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((s) => s.trim().replace(/^(["'])(.*)\1$/, "$2"))
    .filter(Boolean);

export function toDoc(slug: string, data: Record<string, string>, body: string): Doc {
  return {
    slug,
    title: data.title ?? slug,
    aliases: list(data.aliases),
    keywords: list(data.keywords),
    summary: data.summary ?? "",
    draftedBy: data.drafted_by || undefined,
    created: data.created ?? "",
    updated: data.updated ?? data.created ?? "",
    body,
  };
}

const key = (s: string) => s.trim().toLowerCase();

// Title, aliases and slug all find the document; the first document to claim a name keeps it.
export function index(docs: Doc[]) {
  const byName = new Map<string, Doc>();
  for (const d of docs) for (const name of [d.title, ...d.aliases, d.slug]) if (!byName.has(key(name))) byName.set(key(name), d);
  return byName;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Replaces wiki links outside fenced code with HTML the Markdown renderer passes through, and lists the slugs linked.
export function linkify(body: string, byName: Map<string, Doc>) {
  const links = new Set<string>();
  const out = body.split(/(^```[\s\S]*?^```)/m).map((part, i) =>
    i % 2
      ? part
      : part.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target: string, label?: string) => {
          const text = esc((label ?? target).trim());
          const doc = byName.get(key(target));
          if (!doc) return `<span class="wikilink missing" tabindex="0" data-title="${esc(target.trim())}" data-summary="아직 없는 문서예요.">${text}</span>`;
          links.add(doc.slug);
          return `<a class="wikilink" href="/wiki/${doc.slug}/" data-title="${esc(doc.title)}" data-summary="${esc(doc.summary)}" data-keywords="${esc(doc.keywords.join(" · "))}">${text}</a>`;
        }),
  );
  return { body: out.join(""), links: [...links] };
}

// "2026-12-06" → "12월 6일" (the year only when it is not this one).
export function dayLabel(iso: string, now = new Date()) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  return `${y === now.getFullYear() ? "" : `${y}년 `}${m}월 ${d}일`;
}

// An ISO instant → the KST calendar day, "2026-12-07".
export const kstDay = (iso: string) => new Date(Date.parse(iso) + 9 * 3600e3).toISOString().slice(0, 10);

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

export type Revision = { n: number; date: string; note: string; title?: string; added: number; removed: number; lines: Line[] };

// The public history of one document, oldest first: v1 is the version first published, each later push one more.
export function history(rows: { title: string; body_md: string; note: string | null; created_at: string }[]): Revision[] {
  return rows.map((r, i) => {
    const prev = rows[i - 1];
    return {
      n: i + 1,
      date: kstDay(r.created_at),
      note: r.note ?? "",
      title: prev && prev.title !== r.title ? `${prev.title} → ${r.title}` : undefined,
      ...(prev ? diffLines(prev.body_md, r.body_md) : { added: 0, removed: 0, lines: [] }),
    };
  });
}

// GFM footnotes ([^key]) are how a document cites. Sätteri renders them with an English label hidden from sight;
// here the notes become the visible 참고 자료 section, and the ↩ links are labelled in Korean.
// ponytail: string replace on Sätteri's markup; check after an Astro upgrade (src/wiki.test.ts pins the shape).
export const koreanFootnotes = (html: string) =>
  html
    .replace('<h2 class="sr-only" id="footnote-label">Footnotes</h2>', '<h2 id="footnote-label">참고 자료</h2>')
    .replace(/aria-label="Back to reference (\d+)(?:-(\d+))?"/g, (_, n: string, k?: string) => `aria-label="본문의 각주 ${n}${k ? `(${k}번째)` : ""} 위치로 돌아가기"`);

// slug → the documents that link to it, in the order given.
export function backlinks(docs: { slug: string; title: string; links: string[] }[]) {
  const to = new Map<string, { slug: string; title: string }[]>();
  for (const d of docs) for (const target of d.links) if (target !== d.slug) to.set(target, [...(to.get(target) ?? []), { slug: d.slug, title: d.title }]);
  return to;
}
