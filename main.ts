// Rejected Olympic Sports — entry program.
// Writes exactly one funny rejected Olympic sport line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  // A broadcast-ready event: plausible enough to announce, absurd enough to reject.
  "Synchronized spreadsheet: four accountants, one pivot table, and a gold medal for whoever finds the error first.";

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  // Explicit utf8 so the gate reads the file exactly as written.
  writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
  console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
}

writeEntry();
