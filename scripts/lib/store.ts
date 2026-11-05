// Every row Readery keeps about articles and readers, and the only module that reads or writes them. They live in D1
// next to the posts, so the public repo carries code only.
//   items              shared: what was published, one row per article
//   profile_revisions  per reader, append-only: the latest row is the current profile, the rest is its update log
//   judgments          per reader: the filter's verdict on each item
import { configured, envFrom, query } from "./d1.ts";
import type { Profile, Route } from "./llm/judgments.ts";

export type Item = {
  id: string;
  url: string;
  title: string;
  description?: string;
  site: string;
  lang: "ko" | "en";
  via: Record<string, string>; // source id → where it was seen; two or more keys = "N곳에서 화제"
  library?: string; // a release, blog post or new API page of this tool (Source.library)
  publishedAt?: string;
  collectedAt: string;
};

export type Judgment = { id: string; by: "jev" | "keyword" | "subscribed"; route: Route; model?: string; relevance?: Record<string, number>; junk?: number };

// `follows`: tools whose every item passes. `keywords`: the filter when Jev is unreachable.
export type ReaderProfile = Profile & { follows: string[] };
export type User = { id: string; profile: ReaderProfile };
export type ProfileRevision = { id: number; profile: ReaderProfile; createdAt: string };

// The database as one function, so a test can hand in a local SQLite instead of D1.
export type Db = <Row>(sql: string, params?: (string | number | null)[]) => Promise<Row[]>;
// Scripts get .env through node --env-file; Astro's dev server puts it in import.meta.env only (as src/content.config.ts does).
const env = () => envFrom({ ...process.env, ...(import.meta as { env?: Record<string, string> }).env });
export const d1: Db = (sql, params) => query(env(), sql, params);
export const hasDb = () => configured(env());

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS items (
  id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  site TEXT NOT NULL,
  lang TEXT NOT NULL,
  via TEXT NOT NULL,
  library TEXT,
  published_at TEXT,
  collected_at TEXT NOT NULL
)`,
  `CREATE TABLE IF NOT EXISTS profile_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  profile TEXT NOT NULL,
  created_at TEXT NOT NULL
)`,
  `CREATE INDEX IF NOT EXISTS profile_revisions_user ON profile_revisions (user_id, id)`,
  `CREATE TABLE IF NOT EXISTS judgments (
  user_id TEXT NOT NULL,
  item_id TEXT NOT NULL,
  judged_by TEXT NOT NULL,
  route TEXT NOT NULL CHECK (route IN ('pass', 'maybe', 'drop')),
  model TEXT,
  relevance TEXT,
  junk REAL,
  PRIMARY KEY (user_id, item_id)
)`,
];

// SQL NULL comes back as a missing key, the way the objects were written.
const defined = <T>(row: Record<string, unknown>) => Object.fromEntries(Object.entries(row).filter(([, v]) => v != null)) as T;

// Rows go up as one JSON array per statement (D1 binds at most 100 parameters). ponytail: 100 rows each; raise if runs get slow.
async function writeRows<T>(db: Db, rows: T[], sql: string, ...before: string[]) {
  for (let i = 0; i < rows.length; i += 100) await db(sql, [...before, JSON.stringify(rows.slice(i, i + 100))]);
}

export async function loadItems(db = d1): Promise<Item[]> {
  const rows = await db<Record<string, string>>(
    `SELECT id, url, title, description, site, lang, via, library, published_at AS publishedAt, collected_at AS collectedAt
     FROM items ORDER BY collected_at, id`,
  );
  return rows.map((r) => defined<Item>({ ...r, via: JSON.parse(r.via) }));
}

// New items, and old ones that showed up in another source (only `via` and `library` change after the first sighting).
export const saveItems = (items: Item[], db = d1) =>
  writeRows(
    db,
    items,
    `INSERT INTO items (id, url, title, description, site, lang, via, library, published_at, collected_at)
     SELECT value->>'id', value->>'url', value->>'title', value->>'description', value->>'site', value->>'lang',
            value->'via', value->>'library', value->>'publishedAt', value->>'collectedAt'
     FROM json_each(?) WHERE true
     ON CONFLICT (id) DO UPDATE SET via = excluded.via, library = excluded.library`,
  );

export async function loadUsers(db = d1): Promise<User[]> {
  const rows = await db<{ user_id: string; profile: string }>(
    `SELECT user_id, profile FROM profile_revisions WHERE id IN (SELECT MAX(id) FROM profile_revisions GROUP BY user_id) ORDER BY user_id`,
  );
  return rows.map((r) => ({ id: r.user_id, profile: JSON.parse(r.profile) }));
}

// Newest first.
export async function loadProfileRevisions(user: string, db = d1): Promise<ProfileRevision[]> {
  const rows = await db<{ id: number; profile: string; created_at: string }>(
    "SELECT id, profile, created_at FROM profile_revisions WHERE user_id = ? ORDER BY id DESC",
    [user],
  );
  return rows.map((r) => ({ id: r.id, profile: JSON.parse(r.profile), createdAt: r.created_at }));
}

// Adds a revision only when the profile differs from the current one; returns its id, or undefined for no change.
export async function saveProfile(user: string, profile: ReaderProfile, createdAt = new Date().toISOString(), db = d1) {
  const json = JSON.stringify(profile);
  const [added] = await db<{ id: number }>(
    `INSERT INTO profile_revisions (user_id, profile, created_at)
     SELECT ?, ?, ? WHERE NOT EXISTS (
       SELECT 1 FROM profile_revisions r WHERE r.id = (SELECT MAX(id) FROM profile_revisions WHERE user_id = ?) AND r.profile = ?)
     RETURNING id`,
    [user, json, createdAt, user, json],
  );
  return added?.id;
}

// "관심사 +1 · 키워드 +3 −1": what one update changed, list by list.
export const PROFILE_LISTS = [
  ["관심사", (p: ReaderProfile) => p.interests.map((t) => t.ko)],
  ["관심 없음", (p: ReaderProfile) => p.notInterested.map((t) => t.ko)],
  ["도구", (p: ReaderProfile) => p.follows],
  ["키워드", (p: ReaderProfile) => p.keywords],
] as const;
export function profileChanges(before: ReaderProfile | undefined, after: ReaderProfile) {
  return PROFILE_LISTS.flatMap(([name, of]) => {
    const old = new Set(before ? of(before) : []);
    const now = new Set(of(after));
    const added = [...now].filter((x) => !old.has(x));
    const removed = [...old].filter((x) => !now.has(x));
    if (!before) return [`${name} ${now.size}`];
    return added.length || removed.length ? [`${name}${added.length ? ` +${added.join(", +")}` : ""}${removed.length ? ` −${removed.join(", −")}` : ""}`] : [];
  });
}

export async function loadJudgments(user: string, db = d1): Promise<Map<string, Judgment>> {
  const rows = await db<Record<string, string | number | null>>(
    `SELECT item_id AS id, judged_by AS "by", route, model, relevance, junk FROM judgments WHERE user_id = ?`,
    [user],
  );
  return new Map(rows.map((r) => [r.id as string, defined<Judgment>({ ...r, relevance: r.relevance == null ? null : JSON.parse(r.relevance as string) })]));
}

// Upserts: an old item can get a new verdict when it shows up in a followed tool's feed.
export const saveJudgments = (user: string, judgments: Judgment[], db = d1) =>
  writeRows(
    db,
    judgments,
    `INSERT INTO judgments (user_id, item_id, judged_by, route, model, relevance, junk)
     SELECT ?, value->>'id', value->>'by', value->>'route', value->>'model', value->'relevance', value->>'junk'
     FROM json_each(?) WHERE true
     ON CONFLICT (user_id, item_id) DO UPDATE SET
       judged_by = excluded.judged_by, route = excluded.route, model = excluded.model, relevance = excluded.relevance, junk = excluded.junk`,
    user,
  );
