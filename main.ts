import { writeFileSync, mkdirSync } from "node:fs";

// One Line to Your Past Self Before That Trade — a warning from tomorrow.
// Specific numbers (20x, SOL, $212, 4am) make it a real trade, not advice;
// the last clause is the pain that would actually stop the click.
const entry =
  "Hey, it's you from tomorrow: don't open that 20x SOL long at $212 — by 4am you're liquidated, staring at the ceiling, doing the math on rent money you already spent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
