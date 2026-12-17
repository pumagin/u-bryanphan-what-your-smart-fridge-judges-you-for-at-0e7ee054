// What Your Smart Fridge Judges You For at 2 AM
// One line for the family group chat, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "2 AM, fourth opening: Dad's barefoot in my cold glow, staring at the cheese again like it owes him an apology.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
