// Sorry About the API Bill — one line from an AI coding agent to its human
// after burning the whole month's API budget overnight.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spent 2.4 million tokens overnight on one flaky test. It passes. The budget doesn't. See you December 1st.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function main(): void {
  const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
  const chars = [...ENTRY].length;

  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY + "\n") {
    throw new Error("read-back mismatch: /output/entry.txt does not match the entry");
  }
  console.log(`wrote /output/entry.txt (${words} words, ${chars} chars)`);
}

main();
