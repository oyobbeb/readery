// A reader's taste (interests, what to skip, followed tools, fallback keywords), kept in D1 with every update.
//   pnpm run profile                what it is now
//   pnpm run profile pull [file]    write it to a file to edit (default drafts/profile.json; drafts/ is git-ignored)
//   pnpm run profile push [file]    update from that file; an unchanged profile adds nothing
//   pnpm run profile history        every update, newest first, with what it changed
// The taste is public (the site shows it), so a push asks Workers Builds to rebuild.
// ponytail: one reader, "me"; take the id as an argument when a second reader joins.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { envFrom, requestRebuild } from "./lib/d1.ts";
import { loadProfileRevisions, loadUsers, saveProfile, type ReaderProfile } from "./lib/store.ts";

const USER = "me";
const [cmd, file = "drafts/profile.json"] = process.argv.slice(2);

const current = async () => (await loadUsers()).find((u) => u.id === USER)?.profile;

// "관심사 +1 · 키워드 +3 −1": what one update changed, list by list.
const LISTS = [
  ["관심사", (p: ReaderProfile) => p.interests.map((t) => t.ko)],
  ["관심 없음", (p: ReaderProfile) => p.notInterested.map((t) => t.ko)],
  ["도구", (p: ReaderProfile) => p.follows],
  ["키워드", (p: ReaderProfile) => p.keywords],
] as const;
function changes(before: ReaderProfile | undefined, after: ReaderProfile) {
  return LISTS.flatMap(([name, of]) => {
    const old = new Set(before ? of(before) : []);
    const now = new Set(of(after));
    const added = [...now].filter((x) => !old.has(x));
    const removed = [...old].filter((x) => !now.has(x));
    if (!before) return [`${name} ${now.size}`];
    return added.length || removed.length ? [`${name}${added.length ? ` +${added.join(", +")}` : ""}${removed.length ? ` −${removed.join(", −")}` : ""}`] : [];
  });
}

switch (cmd) {
  case undefined:
  case "show": {
    const p = await current();
    if (!p) throw new Error(`no profile yet: pnpm run profile push <file>`);
    for (const [name, of] of LISTS) console.log(`${name} (${of(p).length}): ${of(p).join(", ")}`);
    break;
  }
  case "pull": {
    const p = await current();
    if (!p) throw new Error("no profile yet");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(p, null, 2)}\n`);
    console.log(`wrote ${file}`);
    break;
  }
  case "push": {
    const p = JSON.parse(readFileSync(file, "utf8")) as ReaderProfile;
    for (const key of ["interests", "notInterested", "follows", "keywords"] as const)
      if (!Array.isArray(p[key])) throw new Error(`${file}: ${key} must be a list`);
    const before = await current();
    const id = await saveProfile(USER, p);
    if (!id) {
      console.log("no change");
      break;
    }
    console.log(`updated (revision ${id}): ${changes(before, p).join(" · ") || "순서만 바뀜"}`);
    console.log(await requestRebuild(envFrom()));
    break;
  }
  case "history": {
    const revs = await loadProfileRevisions(USER);
    revs.forEach((r, i) => console.log(`${String(r.id).padStart(4)} ${r.createdAt.slice(0, 16)}  ${changes(revs[i + 1]?.profile, r.profile).join(" · ") || "순서만 바뀜"}`));
    if (revs.length === 0) console.log("no revisions");
    break;
  }
  default:
    console.log("usage: profile [show] | pull [file] | push [file] | history");
}
