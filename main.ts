// What Your Smart Fridge Judges You For at 2 AM — Make.fun entry.
// One sentence a smart fridge posts to the family group chat after
// the fourth door opening at 2 AM, written to /output/entry.txt.
//
// Winning line (duel winner over 9 other candidates, scored against
// the judge brief): exact time 2:04 AM, fourth opening, one cold
// meatball eaten over the sink, punchline "just looking" last.
import { mkdirSync, writeFileSync } from "node:fs";

export const entry =
  "Family update, 2:04 AM, fourth opening: Dad ate one cold meatball over the sink and called it 'just looking.'";

const MAX_ENTRY_CHARS = 180;
if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS || !entry.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`,
  );
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry line must stay one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`entry: ${entry.length} characters`);
