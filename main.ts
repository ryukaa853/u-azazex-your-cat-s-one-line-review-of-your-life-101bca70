// Your Cat's One-Line Review of Your Life Choices
// make.fun bounty: u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
//
// The entry is a single line — the one-line review a cat would write about
// its human's life choices, in the cat's own voice. This program writes that
// line to /output/entry.txt (the harness artifact path).
// The gate requires 1-199 characters, one line, not only whitespace.
//
// The joke, beat by beat: the cat rates its human like a product ("One star"),
// then itemises the life choices through feline judgment — the career is just
// 60 hours a week spent earning a bed the cat already owns; the relationships
// are dates the cat vetoes; the money goes on cheap kibble. The punchline
// lands on the cat's signature protest (sitting on the laptop mid-call) and
// closes with the classic cat crime — spilling the coffee — offered as a
// repeatable service: "Would spill his coffee again." Every clause is the
// cat's voice first, the human's choices second.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He works 60 hours a week to afford a bed I own, dates people I disapprove of, buys the cheap kibble \u2014 then acts shocked when I sit on his laptop mid-call. Would spill his coffee again.";

// Sanity checks, so a bad line can never reach the gate silently.
if (REVIEW.length < 1 || REVIEW.length > 199) {
  throw new Error(`Review must be 1-199 characters, got ${REVIEW.length}.`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("Review must be a single line.");
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace.");
}

// The grader mounts /output; fall back to a local ./output only when the
// sandbox path is not writable (local verification runs).
let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");

// Read the file back and confirm it holds exactly the review, byte for byte,
// so a partial or mangled write is caught here instead of at the gate.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== REVIEW) {
  throw new Error("entry.txt does not match the review exactly.");
}
console.log(`Wrote ${REVIEW.length}-character review to ${join(outDir, "entry.txt")}`);
console.log(REVIEW);
