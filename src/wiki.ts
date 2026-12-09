// The wiki's link graph. Titles and aliases resolve to slugs; [[제목]] and [[제목|보이는 글]] become anchors that carry
// the target's summary for the hover card; every document learns which documents point at it.
import { diffLines, type Line } from "./markdown.ts";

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

// A document can carry two versions side by side: the one Claude drafted ("ai") and the owner's rewrite of it in
// their own style ("me"). Each keeps its own revisions; the site shows the rewrite when there is one.
export type Voice = "ai" | "me";
export type Revision = { n: number; date: string; voice: Voice; note: string; title?: string; added: number; removed: number; lines: Line[] };

// The public history of one document, oldest first: v1 is the version first published, each later push one more.
// A version is compared with the last one in the same voice; the first 내 문체 version with the AI version it rewrote.
export function history(rows: { title: string; body_md: string; note: string | null; voice?: Voice; created_at: string }[]): Revision[] {
  return rows.map((r, i) => {
    const voice = r.voice ?? "ai";
    const before = rows.slice(0, i);
    const prev = before.findLast((p) => (p.voice ?? "ai") === voice) ?? before.at(-1);
    return {
      n: i + 1,
      date: kstDay(r.created_at),
      voice,
      note: r.note ?? "",
      title: prev && prev.title !== r.title ? `${prev.title} → ${r.title}` : undefined,
      ...(prev ? diffLines(prev.body_md, r.body_md) : { added: 0, removed: 0, lines: [] }),
    };
  });
}

// slug → the documents that link to it, in the order given.
export function backlinks(docs: { slug: string; title: string; links: string[] }[]) {
  const to = new Map<string, { slug: string; title: string }[]>();
  for (const d of docs) for (const target of d.links) if (target !== d.slug) to.set(target, [...(to.get(target) ?? []), { slug: d.slug, title: d.title }]);
  return to;
}

// How much of a version is still the AI draft, sentence by sentence: a sentence is the AI's when the draft has it
// word for word. Counts are characters a reader sees, without spaces, link targets or footnote keys. The returned body
// wraps those sentences in <span class="kept"> so the page can paint them (「AI 문장 표시」). Headings, tables, HTML,
// code and footnote definitions are left out. Code spans and links are never cut, so a span never lands inside one.
// ponytail: exact sentence match, so one changed word makes a sentence yours; a similarity score if that reads unfair.
export type Share = { kept: number; total: number };
export function aiShare(body: string, draft: string): Share & { body: string } {
  const theirs = new Set<string>();
  eachSentence(draft, (s) => (theirs.add(s), s));
  let kept = 0;
  let total = 0;
  const marked = eachSentence(body, (s) => {
    const n = plain(s).length;
    total += n;
    if (!theirs.has(s)) return s;
    kept += n;
    return `<span class="kept">${s}</span>`;
  });
  return { body: marked, kept, total };
}
// Floored, so a version with any sentence of yours never reads 100%.
export const percent = ({ kept, total }: Share) => (total ? Math.floor((kept / total) * 100) : 0);

const WHOLE = /`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|\*\*[^*]*\*\*|<[^>]*>/g;
function eachSentence(body: string, fn: (s: string) => string) {
  let fence = false;
  return body
    .split("\n")
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      const [, lead, text, tail] = /^(\s*(?:(?:[-*+]|\d+\.)\s+|>\s?)*)(.*?)(\s*)$/.exec(line)!;
      if (fence || !text || /^(```|~~~|#|\||<|\[\^[^\]]+\]:|[-*_]{3,}$)/.test(text)) return line;
      const saved: string[] = [];
      const masked = text.replace(WHOLE, (m) => `${saved.push(m) - 1}`);
      const sentences = masked.split(/(?<=[.!?])\s+/).map((s) => s.replace(/(\d+)/g, (_, i) => saved[+i]));
      return lead + sentences.map(fn).join(" ") + tail;
    })
    .join("\n");
}
const plain = (s: string) =>
  s
    .replace(/\[\^[^\]]+\]/g, "")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a: string, b?: string) => b ?? a)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>|[`*\s]/g, "");
