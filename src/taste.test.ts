import assert from "node:assert/strict";
import { test } from "node:test";
import type { Item, Judgment } from "../scripts/lib/store.ts";
import { tasteStats, updateLog } from "./taste.ts";

const item = (id: string, collectedAt: string, via: string[]): Item =>
  ({ id, url: `https://example.com/${id}`, title: id, site: "example.com", lang: "en", via: Object.fromEntries(via.map((v) => [v, "x"])), collectedAt });
const jev = (id: string, route: Judgment["route"], p2: number, model = "jev-1"): Judgment => ({ id, by: "jev", model, route, relevance: { "0": 0, "1": 1 - p2, "2": p2 } });

test("followed tools count in the totals but not in rates, days, sources or the histogram", () => {
  const items = [
    item("a", "2026-10-11T15:00:00.000Z", ["hn", "geeknews"]), // KST 10-12
    item("b", "2026-10-12T01:00:00.000Z", ["hn"]),
    item("c", "2026-10-12T02:00:00.000Z", ["vite"]),
    item("d", "2026-11-05T01:00:00.000Z", ["hn"]),
    item("e", "2026-11-05T02:00:00.000Z", ["lobsters"]), // not judged yet
  ];
  const judgments = new Map<string, Judgment>([
    ["a", jev("a", "pass", 0.85)],
    ["b", jev("b", "drop", 0.05)],
    ["c", { id: "c", by: "subscribed", route: "pass" }],
    ["d", jev("d", "maybe", 1, "jev-2")],
  ]);
  const s = tasteStats(items, judgments);
  assert.deepEqual(s.all, { pass: 2, maybe: 1, drop: 1, total: 4 });
  assert.equal(s.subscribed, 1);
  assert.equal(s.since, "2026-10-12");
  assert.equal(s.lastCollected, "2026-11-05T01:00:00.000Z");
  assert.equal(s.model, "jev-2");
  assert.deepEqual(s.days, [
    { date: "2026-11-05", pass: 0, maybe: 1, drop: 0, total: 1 },
    { date: "2026-10-12", pass: 1, maybe: 0, drop: 1, total: 2 },
  ]);
  assert.deepEqual(s.sources.map((r) => [r.name, r.pass, r.total]), [["Hacker News", 1, 3], ["GeekNews", 1, 1]]);
  assert.deepEqual(s.bins, [1, 0, 0, 0, 0, 0, 0, 0, 1, 1]);
  assert.equal(s.jevCount, 3);
});

test("the update log names the first revision and what each later one changed", () => {
  const base = { interests: [{ ko: "웹", en: "The web." }], notInterested: [], follows: ["vite"], keywords: ["vite"] };
  const log = updateLog([
    { id: 3, createdAt: "2026-11-05T00:00:00.000Z", profile: { ...base, keywords: ["astro"] } },
    { id: 2, createdAt: "2026-10-20T00:00:00.000Z", profile: base },
    { id: 1, createdAt: "2026-10-12T00:00:00.000Z", profile: { ...base, follows: [] } },
  ]);
  assert.deepEqual(log.map((l) => l.text), ["키워드 +astro −vite", "도구 +vite", "처음 정함 · 관심사 1 · 관심 없음 0 · 도구 0 · 키워드 1"]);
});
