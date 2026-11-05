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
import { PROFILE_LISTS, loadProfileRevisions, loadUsers, profileChanges, saveProfile, type ReaderProfile } from "./lib/store.ts";

const USER = "me";
const [cmd, file = "drafts/profile.json"] = process.argv.slice(2);

const current = async () => (await loadUsers()).find((u) => u.id === USER)?.profile;

switch (cmd) {
  case undefined:
  case "show": {
    const p = await current();
    if (!p) throw new Error(`no profile yet: pnpm run profile push <file>`);
    for (const [name, of] of PROFILE_LISTS) console.log(`${name} (${of(p).length}): ${of(p).join(", ")}`);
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
    console.log(`updated (revision ${id}): ${profileChanges(before, p).join(" · ") || "순서만 바뀜"}`);
    console.log(await requestRebuild(envFrom()));
    break;
  }
  case "history": {
    const revs = await loadProfileRevisions(USER);
    revs.forEach((r, i) => console.log(`${String(r.id).padStart(4)} ${r.createdAt.slice(0, 16)}  ${profileChanges(revs[i + 1]?.profile, r.profile).join(" · ") || "순서만 바뀜"}`));
    if (revs.length === 0) console.log("no revisions");
    break;
  }
  default:
    console.log("usage: profile [show] | pull [file] | push [file] | history");
}
