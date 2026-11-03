// Cloudflare D1 over its REST API: the same client for the build and for scripts, no Worker binding.
//   READERY_CF_ACCOUNT_ID, READERY_D1_TOKEN (D1 Read/Edit)  who we are
//   READERY_D1_ID                                         which database (`post init` creates it and prints the id)
//   READERY_DEPLOY_HOOK                                   optional: Workers Builds deploy hook, called when live content changes
// The names avoid CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID on purpose: wrangler reads those to deploy, and a
// D1-only token under that name would hijack the deploy step in CI.
// ponytail: one request per statement; D1's batch endpoint can come when a script needs it.
export type D1Env = { accountId?: string; token?: string; databaseId?: string; deployHook?: string };
export const envFrom = (e: Record<string, string | undefined> = process.env): D1Env => ({
  accountId: e.READERY_CF_ACCOUNT_ID,
  token: e.READERY_D1_TOKEN,
  databaseId: e.READERY_D1_ID,
  deployHook: e.READERY_DEPLOY_HOOK,
});
export const configured = (env: D1Env) => Boolean(env.accountId && env.token && env.databaseId);

const API = "https://api.cloudflare.com/client/v4";

async function call<T>(env: D1Env, path: string, body: unknown): Promise<T> {
  if (!env.accountId || !env.token) throw new Error("set READERY_CF_ACCOUNT_ID and READERY_D1_TOKEN");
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

// Ask Workers Builds to rebuild the site. The hook URL is its own credential, so it lives only in .env.
export async function requestRebuild(env: D1Env): Promise<string> {
  if (!env.deployHook) return "READERY_DEPLOY_HOOK 이 없어 다시 빌드하지 않았어요. 다음 빌드부터 반영돼요.";
  const res = await fetch(env.deployHook, { method: "POST" });
  return res.ok ? "사이트를 다시 빌드하도록 요청했어요." : `다시 빌드 요청 실패(HTTP ${res.status}). 대시보드에서 빌드를 돌려 주세요.`;
}
