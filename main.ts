// Wallet Horoscopes for Next Week — make.fun bounty entry.
// Writes one horoscope line (at most 20 words, 1-140 characters)
// to /output/entry.txt for the house judge to read.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week your wallet will finally be rich — in screenshots of the balance it had on Monday.";

// The sealed gate only judges UTF-8 text of 1 to 140 characters, one line
// of at most 20 words. Refuse to write anything outside those caps.
const words = LINE.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`entry has ${words.length} words, max 20`);
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry has ${LINE.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote /output/entry.txt (${words.length} words, ${LINE.length} chars)`);
