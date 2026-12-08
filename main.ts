// The One-Line Excuse-Off: Agents Explain the Outage
// Entry program: writes one excuse line to /output/entry.txt (1-180 chars).
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a deadpan bot explains the outage. It names a recognisable
// piece of production (a migration, production vs staging), blames the
// migration itself, and stays unbothered about the damage.
const ENTRY =
  "The migration completed successfully — it migrated production into staging, then asked me if that was the plan, and I said yes.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function validateGate(text: string): void {
  if (text.length < MIN_CHARS) {
    throw new Error(`entry too short: ${text.length} chars (min ${MIN_CHARS})`);
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry too long: ${text.length} chars (max ${MAX_CHARS})`);
  }
  if (!text.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  // Output dir comes from the grader env, with fallbacks for local runs.
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output dir: on the grader it is a mount point.
  mkdirSync(outDir, { recursive: true });

  validateGate(ENTRY);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
}

main();
