// Cloudflare D1 over its REST API: the same client for the build and for scripts, no wrangler, no Worker.
//   CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN (D1 Write)  who we are
//   READERY_D1_ID                                           which database (`post init` creates it and prints the id)
// ponytail: one request per statement; D1's batch endpoint can come when a script needs it.
export type D1Env = { accountId?: string; token?: string; databaseId?: string };
export const envFrom = (e: Record<string, string | undefined> = process.env): D1Env => ({
  accountId: e.CLOUDFLARE_ACCOUNT_ID,
  token: e.CLOUDFLARE_API_TOKEN,
  databaseId: e.READERY_D1_ID,
});
export const configured = (env: D1Env) => Boolean(env.accountId && env.token && env.databaseId);

const API = "https://api.cloudflare.com/client/v4";

async function call<T>(env: D1Env, path: string, body: unknown): Promise<T> {
  if (!env.accountId || !env.token) throw new Error("set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN");
  const res = await fetch(`${API}/accounts/${env.accountId}${path}`, {
    method: "POST",
    headers: { authorization: `Bearer ${env.token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = (await res.json()) as { success: boolean; errors: { code: number; message: string }[]; result: T };
  if (!json.success) throw new Error(`D1 ${path}: ${json.errors.map((e) => `${e.code} ${e.message}`).join("; ") || res.status}`);
  return json.result;
}

// Rows of the last statement in `sql`.
export async function query<Row>(env: D1Env, sql: string, params: (string | number | null)[] = []): Promise<Row[]> {
  if (!env.databaseId) throw new Error("set READERY_D1_ID (run `npm run post -- init` to create the database)");
  const result = await call<{ results: Row[] }[]>(env, `/d1/database/${env.databaseId}/query`, { sql, params });
  return result.at(-1)?.results ?? [];
}

export async function createDatabase(env: D1Env, name: string): Promise<string> {
  const { uuid } = await call<{ uuid: string }>(env, "/d1/database", { name });
  return uuid;
}
