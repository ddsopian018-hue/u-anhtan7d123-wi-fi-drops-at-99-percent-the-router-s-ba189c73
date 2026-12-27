import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: revenge symmetry, not the stock microwave/bill/sorry defaults.
   The universal 10-second unplug ritual returns as the router's own
   10 seconds, taken at exactly 99%, so the sting lands in the last words. */
const line =
  "You unplugged me for 10 seconds to 'fix' me, so at 99% I'm taking my 10 seconds back.";

if (line.length > 180 || line.includes("\n")) {
  throw new Error("entry must be one line of at most 180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
