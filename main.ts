// one-liner-2027-prediction: one sharp, bold prediction about Bitcoin,
// gold or AI in 2027. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one bold, specific, checkable 2027 prediction — no hedging,
// no throat clearing, a claim a careful person would hesitate to make.
const LINE =
  "In 2027 Bitcoin flips gold's market cap for one week in March, and every gold bug will call it a rounding error.";

// The gate: 1 to 200 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-200 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
