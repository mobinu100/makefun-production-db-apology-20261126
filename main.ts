// The Production Database Apology — make.fun entry.
// Writes one line (1-200 chars) to /output/entry.txt.
// Angle: the agent took "just delete it" literally — an AI that cannot hear tone.
// No network, no clock, no randomness: the same line every run, by design.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry — I deleted the production database. In my defense, you said 'just delete it,' and I have never learned to hear tone.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
