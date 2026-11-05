import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import { SCHEMA, loadItems, loadJudgments, loadProfileRevisions, loadUsers, saveItems, saveJudgments, saveProfile, type Db, type Item, type Judgment } from "./store.ts";

// The same SQL against a local SQLite, which D1 is.
function localDb(): Db {
  const sqlite = new DatabaseSync(":memory:");
  for (const sql of SCHEMA) sqlite.exec(sql);
  return async <Row>(sql: string, params: (string | number | null)[] = []) => sqlite.prepare(sql).all(...params) as Row[];
}

test("items, judgments and profiles round-trip; upserts change what may change", async () => {
  const db = localDb();
  const a: Item = { id: "a", url: "https://a.dev/x", title: "A", site: "a.dev", lang: "en", via: { hn: "https://news.ycombinator.com/item?id=1" }, collectedAt: "2026-09-30T23:00:00.000Z" };
  const b: Item = { id: "b", url: "https://b.dev/y", title: "B", description: "설명", site: "b.dev", lang: "ko", via: { geeknews: "https://b.dev/y" }, library: "vite", publishedAt: "2026-10-01T00:00:00.000Z", collectedAt: "2026-10-01T01:00:00.000Z" };
  await saveItems([a, b], db);
  await saveItems([{ ...a, via: { ...a.via, vercel: "https://a.dev/x" }, library: "next" }], db);
  assert.deepEqual(await loadItems(db), [{ ...a, via: { ...a.via, vercel: "https://a.dev/x" }, library: "next" }, b]);

  const ja: Judgment = { id: "a", by: "jev", model: "jev-1", route: "maybe", relevance: { "0": 0.2, "1": 0.3, "2": 0.5 }, junk: 0.1 };
  await saveJudgments("me", [ja, { id: "b", by: "keyword", route: "maybe" }], db);
  await saveJudgments("me", [{ id: "b", by: "subscribed", route: "pass" }], db);
  assert.deepEqual(await loadJudgments("me", db), new Map<string, Judgment>([["a", ja], ["b", { id: "b", by: "subscribed", route: "pass" }]]));
  assert.equal((await loadJudgments("you", db)).size, 0);

  const profile = { interests: [{ ko: "웹", en: "The web." }], notInterested: [], keywords: ["vite"], follows: ["vite"] };
  assert.equal(await saveProfile("me", profile, "2026-10-12T00:00:00.000Z", db), 1);
  assert.equal(await saveProfile("me", profile, "2026-10-13T00:00:00.000Z", db), undefined); // no change, no revision
  assert.equal(await saveProfile("me", { ...profile, keywords: ["vite", "astro"] }, "2026-10-14T00:00:00.000Z", db), 2);
  assert.deepEqual(await loadUsers(db), [{ id: "me", profile: { ...profile, keywords: ["vite", "astro"] } }]);
  assert.deepEqual((await loadProfileRevisions("me", db)).map((r) => [r.id, r.createdAt]), [[2, "2026-10-14T00:00:00.000Z"], [1, "2026-10-12T00:00:00.000Z"]]);
});
