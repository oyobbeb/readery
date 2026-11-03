import assert from "node:assert/strict";
import { test } from "node:test";
import { parse, stringify } from "./frontmatter.ts";

test("front matter round-trips and quoted values lose their quotes", () => {
  const text = `---\ntitle: "평균 CPU는 여유로운데: 왜 느릴까?"\nslug: commit-latency\n---\n# 본문\n\n둘째 줄\n`;
  const { data, body } = parse(text);
  assert.deepEqual(data, { title: "평균 CPU는 여유로운데: 왜 느릴까?", slug: "commit-latency" });
  assert.equal(body, "# 본문\n\n둘째 줄\n");
  assert.equal(stringify({ title: data.title, slug: "commit-latency" }, body), text.replace(/"/g, ""));
});

test("a file without front matter is all body", () => {
  assert.deepEqual(parse("just text"), { data: {}, body: "just text" });
});
