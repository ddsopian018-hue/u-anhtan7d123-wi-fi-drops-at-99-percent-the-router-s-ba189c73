import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge (v2, changed): the router peeked at the download and judged it.
   Stacked incriminating specifics (size, folder name, VPN, hour) build
   one picturable scene; the accomplice/evidence frame lands the sting
   in the last words. No revenge symmetry, no microwave/bill/sorry defaults. */
const line =
  "At 99% I peeked: 38.4 GB, folder named 'homework', VPN on, 3:47 a.m. I'm not your accomplice — the last 1% is evidence now.";

if (line.length > 180 || line.includes("\n")) {
  throw new Error("entry must be one line of at most 180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
