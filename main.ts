// The Funniest Excuse for Skipping a Meeting — make.fun entry
// u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
//
// The program writes one line to /output/entry.txt: the funniest excuse for
// skipping a meeting. The line is a fixed constant — fully deterministic,
// no randomness, no clock, no network, no input besides the output
// directory. It self-checks the competition gate (UTF-8 text, 1 to 140
// characters, a single non-blank line) and fails loudly instead of shipping
// an invalid artifact.
//
// The joke: the excuse is itself a meeting — stuck in another meeting about
// why there are too many meetings. It sounds like something a real person
// would actually say, it is an excuse for skipping a meeting, and the
// loop-closing punchline lands on first read with no setup owed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I missed it — I was stuck in another meeting about why we have too many meetings.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}
if (EXCUSE.trim() === "" || EXCUSE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (87, gate is 1-140).
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
// Read back and confirm the file on disk is byte-for-byte the line.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== EXCUSE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
