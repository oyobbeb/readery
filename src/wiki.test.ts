import assert from "node:assert/strict";
import { test } from "node:test";
import { aiShare, backlinks, history, index, linkify, list, percent, toDoc } from "./wiki.ts";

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

test("history compares a 내 문체 version with the AI version it rewrote, and AI fixes with the AI line", () => {
  const h = history([
    { title: "CORS", body_md: "가\n나", note: null, voice: "ai", created_at: "2026-12-07T01:00:00Z" },
    { title: "CORS", body_md: "가\n나를 내 말로", note: "내 문체로", voice: "me", created_at: "2026-12-08T01:00:00Z" },
    { title: "CORS", body_md: "가\n나\n다", note: "사실 고침", voice: "ai", created_at: "2026-12-09T01:00:00Z" },
  ]);
  assert.deepEqual(h.map((r) => [r.n, r.voice, r.added, r.removed]), [
    [1, "ai", 0, 0],
    [2, "me", 1, 1],
    [3, "ai", 1, 0],
  ]);
});

test("AI share counts the draft's sentences kept word for word, and marks them without cutting code, links or structure", () => {
  const draft = "## 무엇인가\n\nCORS는 예외를 허락한다. 브라우저는 `a. b`를 본다.[^mdn]\n\n- 서버가 정한다.\n\n```\n코드. 그대로.\n```\n\n[^mdn]: MDN. 설명.";
  const mine = "## 무엇인가\n\nCORS는 예외를 허락한다. 처음엔 프런트 문제인 줄 알았다. 브라우저는 `a. b`를 본다.[^mdn]\n\n- 서버가 정한다.\n\n```\n코드. 그대로.\n```\n\n[^mdn]: MDN. 설명.";
  const s = aiShare(mine, draft);
  assert.equal(s.body, "## 무엇인가\n\n<span class=\"kept\">CORS는 예외를 허락한다.</span> 처음엔 프런트 문제인 줄 알았다. <span class=\"kept\">브라우저는 `a. b`를 본다.[^mdn]</span>\n\n- <span class=\"kept\">서버가 정한다.</span>\n\n```\n코드. 그대로.\n```\n\n[^mdn]: MDN. 설명.");
  assert.deepEqual([s.kept, s.total], [32, 46]);
  assert.equal(percent(s), 69);
  assert.equal(percent(aiShare(draft, draft)), 100);
  assert.equal(percent(aiShare(draft, "")), 0);
});
