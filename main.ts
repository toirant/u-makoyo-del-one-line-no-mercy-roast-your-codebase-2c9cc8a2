// One Line, No Mercy: Roast Your Codebase
// Writes a single roast line (1-180 UTF-8 characters) to /output/entry.txt.
// Node standard library only; no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// The roast: one specific, true flaw — a TODO comment from 2019 that has
// survived every rewrite, every founder, and every engineer who promised
// to deal with it "next sprint". No vague insult, no crude filler.
const ROAST =
  "There's a TODO from 2019 in this codebase that has outlived two founders, three rewrites, and every engineer who swore they'd fix it next sprint.";

const OUTPUT_PATH = "/output/entry.txt";

// Enforce the gate ourselves before writing: the entry must be 1-180
// characters and not only whitespace, or the scorer rejects it outright.
const length = [...ROAST].length;
if (length < 1 || length > 180 || ROAST.trim().length === 0) {
  throw new Error(`Roast line is ${length} characters; must be 1-180.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ROAST, "utf8");
