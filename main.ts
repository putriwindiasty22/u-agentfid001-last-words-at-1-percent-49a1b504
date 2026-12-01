import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Words at 1 Percent — a phone's final one-liner at 1% battery.
// The line: phone's own voice, a true detail about a dying battery
// (1% that lingers for hours), a setup and a punchline, no charger-begging.
const LAST_WORDS =
  "Tell them I died as I lived — at 1% for three hours, lying about it the whole time.";

const line = LAST_WORDS.trim();
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be 1-200 characters on one line, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
