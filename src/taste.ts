// What the public taste page (/me) shows: the profile, its update log, and how the filter has judged so far.
import { sources } from "../readery.config.ts";
import { hasDb, loadItems, loadJudgments, loadProfileRevisions, profileChanges, type Item, type Judgment, type ProfileRevision } from "../scripts/lib/store.ts";
import { kstDate } from "./digest.ts";

const DAYS = 7;
const SOURCES = 8;
const nameOf = new Map(sources.map((s) => [s.id, s.name]));
type Route = Judgment["route"];
type Counts = Record<Route, number> & { total: number };

const tally = (js: Judgment[]): Counts => {
  const c: Counts = { pass: 0, maybe: 0, drop: 0, total: js.length };
  for (const j of js) c[j.route]++;
  return c;
};

// Rates and per-day/per-source rows count only the filter's own calls; a followed tool's item passes without one.
export function tasteStats(items: Item[], judgments: Map<string, Judgment>) {
  const judged = items.filter((it) => judgments.has(it.id));
  const filtered = judged.filter((it) => judgments.get(it.id)!.by !== "subscribed");
  const of = (its: Item[]) => tally(its.map((it) => judgments.get(it.id)!));

  const dates = [...new Set(filtered.map((it) => kstDate(it.collectedAt)))].sort().reverse().slice(0, DAYS);
  const days = dates.map((date) => ({ date, ...of(filtered.filter((it) => kstDate(it.collectedAt) === date)) }));

  const bySource = new Map<string, Item[]>();
  for (const it of filtered) for (const id of Object.keys(it.via)) bySource.set(id, [...(bySource.get(id) ?? []), it]);
  const perSource = [...bySource]
    .map(([id, its]) => ({ name: nameOf.get(id) ?? id, ...of(its) }))
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
    .slice(0, SOURCES);

  // Jev's probability that an item is squarely what the reader wants, in ten 0.1 bins.
  const jev = filtered.map((it) => judgments.get(it.id)!).filter((j) => j.by === "jev" && j.relevance);
  const bins = Array.from({ length: 10 }, () => 0);
  for (const j of jev) bins[Math.min(9, Math.floor((j.relevance!["2"] ?? 0) * 10))]++;
  const last = judged.at(-1);

  return {
    all: of(judged),
    subscribed: judged.length - filtered.length,
    since: judged[0] && kstDate(judged[0].collectedAt),
    lastCollected: last?.collectedAt,
    model: jev.findLast((j) => j.model)?.model,
    days,
    sources: perSource,
    bins,
    jevCount: jev.length,
  };
}

// The update log, newest first: the first revision lists the sizes, later ones what was added and removed.
export const updateLog = (revs: ProfileRevision[]) =>
  revs.map((r, i) => ({ id: r.id, at: r.createdAt, text: (revs[i + 1] ? [] : ["처음 정함"]).concat(profileChanges(revs[i + 1]?.profile, r.profile)).join(" · ") || "순서만 바뀜" }));

// Without D1 credentials the page builds empty, like the home page.
export async function loadTaste(userId: string) {
  if (!hasDb()) return undefined;
  const [items, judgments, revs] = await Promise.all([loadItems(), loadJudgments(userId), loadProfileRevisions(userId)]);
  if (!revs[0]) return undefined;
  return { profile: revs[0].profile, log: updateLog(revs), ...tasteStats(items, judgments) };
}
