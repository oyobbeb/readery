import assert from "node:assert/strict";
import { test } from "node:test";
import { backlinks, index, linkify, list, toDoc } from "./wiki.ts";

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
