import assert from "node:assert/strict";
import { test } from "node:test";
import { backlinks, diffLines, history, index, koreanFootnotes, linkify, list, toDoc } from "./wiki.ts";

const cors = toDoc("cors", { title: "CORS", aliases: "[Cross-Origin Resource Sharing, 교차 출처 리소스 공유]", keywords: "[웹, 보안]", summary: "응답을 읽어도 되는지 <서버>가 허락한다." }, "");
const csp = toDoc("csp", { title: "CSP", summary: "페이지 주인이 묶는다." }, "");
const byName = index([cors, csp]);

test("a front matter list reads with or without brackets and quotes", () => {
  assert.deepEqual(list('[웹, "보안"]'), ["웹", "보안"]);
  assert.deepEqual(list("웹"), ["웹"]);
  assert.deepEqual(list(undefined), []);
});

test("links resolve by title or alias in any case, keep their label, and carry the target's escaped summary", () => {
  const { body, links } = linkify("[[cors]]와 [[Cross-Origin Resource Sharing|이것]]", byName);
  assert.deepEqual(links, ["cors"]);
  assert.match(body, /<a class="wikilink" href="\/wiki\/cors\/"[^>]*>cors<\/a>/);
  assert.match(body, />이것<\/a>/);
  assert.match(body, /data-summary="응답을 읽어도 되는지 &lt;서버&gt;가 허락한다\."/);
});

test("a link to a missing document stays readable, and fenced code is left alone", () => {
  const { body, links } = linkify("[[XSS]]\n```\n[[CSP]]\n```\n[[CSP]]", byName);
  assert.deepEqual(links, ["csp"]);
  assert.match(body, /<span class="wikilink missing"[^>]*>XSS<\/span>/);
  assert.match(body, /```\n\[\[CSP\]\]\n```/);
});

test("backlinks list who points at a document, never the document itself", () => {
  const to = backlinks([
    { slug: "csp", title: "CSP", links: ["cors", "csp"] },
    { slug: "http-cache", title: "HTTP 캐시", links: ["cors"] },
  ]);
  assert.deepEqual(to.get("cors"), [{ slug: "csp", title: "CSP" }, { slug: "http-cache", title: "HTTP 캐시" }]);
  assert.equal(to.get("csp"), undefined);
});

test("diffLines keeps changes with one line of context and folds the rest", () => {
  const before = "제목\n\n하나\n둘\n셋\n넷\n다섯";
  const after = "제목\n\n하나\n둘\n셋을 고침\n넷\n다섯\n여섯";
  const d = diffLines(before, after);
  assert.equal(d.added, 2);
  assert.equal(d.removed, 1);
  assert.deepEqual(d.lines.map((l) => `${l.op}${l.text}`), ["…", " 둘", "-셋", "+셋을 고침", " 넷", " 다섯", "+여섯"]);
});

test("history numbers versions from the first published one and notes title changes", () => {
  const h = history([
    { title: "CORS", body_md: "가", note: null, created_at: "2026-12-06T16:30:00Z" },
    { title: "CORS 정책", body_md: "가\n나", note: "예시 추가", created_at: "2026-12-07T01:00:00Z" },
  ]);
  assert.deepEqual(h.map((r) => [r.n, r.date, r.note, r.title, r.added]), [
    [1, "2026-12-07", "", undefined, 0],
    [2, "2026-12-07", "예시 추가", "CORS → CORS 정책", 1],
  ]);
});

test("koreanFootnotes shows the notes as 참고 자료 and labels the way back in Korean", () => {
  // The markup Sätteri (Astro 7) renders for a note cited twice.
  const html = '<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2><ol><li id="user-content-fn-a"><p>A <a href="#user-content-fnref-a" data-footnote-backref="" aria-label="Back to reference 1" class="data-footnote-backref">↩</a> <a href="#user-content-fnref-a-2" data-footnote-backref="" aria-label="Back to reference 1-2" class="data-footnote-backref">↩<sup>2</sup></a></p></li></ol></section>';
  const out = koreanFootnotes(html);
  assert.match(out, /<h2 id="footnote-label">참고 자료<\/h2>/);
  assert.match(out, /aria-label="본문의 각주 1 위치로 돌아가기"/);
  assert.match(out, /aria-label="본문의 각주 1\(2번째\) 위치로 돌아가기"/);
});
