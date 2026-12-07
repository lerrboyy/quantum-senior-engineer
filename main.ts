// Quantum One-Liner Sprint — entry program.
//
// Writes exactly one line to /output/entry.txt: the lab note of a qubit
// that held superposition for 0.3 seconds, collapsed the instant a client
// joined the call, and got promoted to senior engineer for it.
//
// The line is a fixed string: no randomness, no clock, no environment
// input, so every run produces byte-identical output.

import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The entry line, byte-exact. Do not change a word: it is the judged text.
const LINE =
  "Our qubit held superposition for 0.3 seconds, then collapsed the moment the client joined the call — so we promoted it to senior engineer: it now only fails when someone important is watching.";

// The sealed scorer accepts 1–280 UTF-8 characters of non-blank text.
// Refuse to write anything outside the gate instead of shipping an
// entry that would score Valid 0 and never reach the judge.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the 1-280 char gate: ${LINE.length} chars`,
  );
}

// The harness mounts a writable output directory at /output. A local run
// may pass a different directory as the first argument.
const outDir = process.argv[2] ?? "/output";

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

// Clear only the CONTENTS of the output directory. The directory itself
// is a grader mount point and must never be removed.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Re-read what landed on disk and confirm it is byte-exact: the grader
// compares runs byte for byte, so a silent encoding surprise here would
// cost the entry even though the in-memory string was right.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk differs from the entry line");
}

const digest = createHash("sha256").update(LINE, "utf8").digest("hex");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")} (sha256 ${digest})`);
