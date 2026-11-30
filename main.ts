// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke (max 140 chars) to /output/entry.txt.
// Node 22, no dependencies, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our deploy pipeline has one step: pray. The rollback plan is also pray, but louder.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate: UTF-8 text, 1-140 characters, not only whitespace, one line.
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 140) {
    fail(`joke is ${text.length} chars, must be 1-140`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("joke must be a single line");
  }

  // Create /output if missing; never remove it (grader may own the mount).
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, `${text}\n`, "utf8");
  console.log(`wrote ${text.length} chars to ${OUT_FILE}`);
}

main();
