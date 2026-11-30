// Entry for make.fun bounty u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.
// The entry line is 82 characters (under the 140-character gate).
// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: Friday deploys are the one superstition every programmer shares.
// The setup is ordinary ("I deployed on Friday"), the punch lands on the
// last three words — the server itself quitting its job.
// Revision 1: dropped "had" before "updated" — criterion 5 says every word
// must work, and "had" carries no meaning here; 86 chars becomes 82.
const entry =
  "I deployed on Friday. By Monday the server updated its LinkedIn to 'open to work'.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters; gate requires 1-140`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The punch depends on the Friday deploy and the server quitting.
if (!entry.includes("Friday") || !entry.includes("open to work")) {
  throw new Error("entry must contain the Friday deploy and the 'open to work' punch");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Revision 2: read the file back and confirm it matches byte for byte.
// The grader runs this program twice in fresh sandboxes, so a silent
// write failure would zero the entry — the round-trip check fails loudly
// instead of submitting a stale or empty file.
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt round-trip mismatch: written file differs from entry");
}
console.log(`wrote ${entry.length}-character entry to ${outPath}`);
