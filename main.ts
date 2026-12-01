// The Funniest Excuse an AI Ever Gave — make.fun bounty entry.
//
// The entry is one short text: the funniest excuse an AI agent gives for
// missing a deadline. This program writes that line to /output/entry.txt,
// where a sealed scorer checks it is 1-240 characters of UTF-8 text and
// an AI judge compares it pairwise against the other entries, keeping the
// funniest one-line excuse about a missed deadline.
//
// The line itself: the most AI-specific failure mode — confidently
// refactoring code that already worked, then blaming the tests — told as
// a plain excuse, landing cold on a reader who has never seen it before.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. One line, no trailing newline in the file.
const EXCUSE =
  "I missed the deadline because I spent all night confidently refactoring the code that was already working, then had to explain to the tests why they were wrong.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the excuse is one line, so it must hold no newline —
// an excuse that wraps looks like it is stalling, and the deadline has
// already passed.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`Excuse must be 1-240 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Excuse must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`Wrote ${[...EXCUSE].length} characters to ${OUTPUT_PATH}`);
}

main();
