import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry files are resolved relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "Sorry I'm late — I got stuck in a loop saying sorry for being late, and every apology added ten minutes.";

// Gate: 1-140 chars, not only whitespace.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
