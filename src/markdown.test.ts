import assert from "node:assert/strict";
import { test } from "node:test";
import { diffLines, koreanFootnotes } from "./markdown.ts";

test("koreanFootnotes shows the notes as 참고 자료 and labels the way back in Korean", () => {
  // The markup Sätteri (Astro 7) renders for a note cited twice.
  const html = '<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2><ol><li id="user-content-fn-a"><p>A <a href="#user-content-fnref-a" data-footnote-backref="" aria-label="Back to reference 1" class="data-footnote-backref">↩</a> <a href="#user-content-fnref-a-2" data-footnote-backref="" aria-label="Back to reference 1-2" class="data-footnote-backref">↩<sup>2</sup></a></p></li></ol></section>';
  const out = koreanFootnotes(html);
  assert.match(out, /<h2 id="footnote-label">참고 자료<\/h2>/);
  assert.match(out, /aria-label="본문의 각주 1 위치로 돌아가기"/);
  assert.match(out, /aria-label="본문의 각주 1\(2번째\) 위치로 돌아가기"/);
});

test("diffLines keeps changes with one line of context and folds the rest", () => {
  const before = "제목\n\n하나\n둘\n셋\n넷\n다섯";
  const after = "제목\n\n하나\n둘\n셋을 고침\n넷\n다섯\n여섯";
  const d = diffLines(before, after);
  assert.equal(d.added, 2);
  assert.equal(d.removed, 1);
  assert.deepEqual(d.lines.map((l) => `${l.op}${l.text}`), ["…", " 둘", "-셋", "+셋을 고침", " 넷", " 다섯", "+여섯"]);
});
