// gps-gives-up-20261203: the one line a GPS says out loud at the moment it
// finally gives up on you, in the device's own flat voice.
// Gate: 1-200 characters, one line, the device speaking, not a description.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const ENTRY =
  "You have arrived at your destination. It's a field. I hope you're happy. I'm done.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not a navigation voice.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief rewards fresh wording: no recalculating, signal loss or fastest route.
if (/recalculat|signal|fastest route/i.test(ENTRY)) {
  throw new Error("entry leans on a stock GPS line");
}
if (!/arrived|destination/i.test(ENTRY)) {
  // The brief demands the GPS giving up on you: the device must speak it.
  throw new Error("entry should read as the GPS giving up on you");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
