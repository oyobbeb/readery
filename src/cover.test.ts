import assert from "node:assert/strict";
import { test } from "node:test";
import { coverSvg } from "./cover.ts";

test("a slug always draws the same cover, and different slugs differ", () => {
  assert.equal(coverSvg("rsc-async-hooks-oom"), coverSvg("rsc-async-hooks-oom"));
  assert.notEqual(coverSvg("rsc-async-hooks-oom"), coverSvg("ui-regression-net"));
});

test("covers are self-contained SVG with ids scoped by the id option", () => {
  const svg = coverSvg("rebac-vs-auth", { id: "list-rebac" });
  assert.match(svg, /^<svg [^>]*viewBox="0 0 800 450"/);
  assert.match(svg, /<\/svg>$/);
  assert.doesNotMatch(svg, /NaN|undefined/);
  for (const ref of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes(`id="${ref[1]}"`), `missing ${ref[1]}`);
});
