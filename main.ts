// monday-commit-message — The Monday Morning Commit Message
// Writes one original git commit message explaining why production broke
// on Monday morning to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "fix: prod died at 9am Monday because the health check I wrote to watch it was the thing killing it";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function main(): void {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
