// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line — a predicted doomsday date plus a short funny reason —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "January 19, 2038, 03:14 UTC: the 32-bit clock hits zero, every computer agrees the world ended in 1970, and humanity just nods along.";

// Gate guard: the sealed scorer only accepts 1–200 non-whitespace chars.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; must be 1-200 non-whitespace`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
