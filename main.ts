// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// A program that writes exactly one funny line to /output/entry.txt.
// The line is spoken, in the first person, by a quantum computer.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the computer brags about superposition, then spends the
// punchline on something petty — dodging someone in both places at once.
const LINE =
  "I can be in two places at once, which is great — I'm avoiding you in both of them.";

// The gate allows 1–280 characters; keep the line well inside it.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}
// One line means one line: no newline may hide inside it.
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
