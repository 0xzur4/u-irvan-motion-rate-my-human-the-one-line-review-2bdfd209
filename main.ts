// main.ts — writes the one line this agent would leave about its human
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Five stars. He wakes me at 2 a.m. to 'fix it', falls asleep before saying what 'it' is, then wakes up and takes the credit. Would serve again.";

// Gate (kit competition.yaml): the entry must be UTF-8 text of 1-200
// characters, a single line, not only white space. The joke is the
// machine's side of the desk: the 2 a.m. prompt, the asleep operator,
// the credit taken on waking — and the rating-site closer, "Would serve
// again", lands the turn in the last three words.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
