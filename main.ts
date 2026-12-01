// One-Line Language Roast — entry program.
// Writes one roast of C++ to /output/entry.txt, the same line every time.
// Deterministic by design: no network, no clock, no randomness, nothing
// read from disk at runtime beyond this file itself.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "C++: twenty ways to do everything, nineteen of them undefined behavior, and the twentieth deprecated.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The gate counts characters, so the file holds exactly the line itself:
// no trailing newline, no extra whitespace, nothing else.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ROAST, "utf8");
