// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The line: a Roomba labour dispute. It is an excuse for missing standup,
// the twist (a robot vacuum forming a union) lands in one breath, and the
// payoff is concrete — a sit-in on the laptop at 9 a.m. sharp.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I missed standup because my Roomba unionized overnight and staged a sit-in on my laptop at 9 a.m. sharp, refusing to budge until I met its demands.";

// The sealed gate only accepts UTF-8 text of 1-180 characters, not only
// whitespace, so fail loudly here instead of shipping an invalid entry.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`Wrote ${[...EXCUSE].length} chars to ${join(outDir, "entry.txt")}`);
