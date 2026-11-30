// Funniest Robot Vacuum Dating Bio — make.fun entry.
// Writes one line, the funniest dating-app bio a robot vacuum cleaner
// would post about itself, to /output/entry.txt. The grader runs this
// file with Node 22; outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 160 characters. The bio has to sound like the machine
// wrote it: it lists what it literally does — circles, bumps, returns —
// and turns the last one into the come-on, because "suction" is the one
// word only a vacuum can flirt with.
const LINE =
  "I go in circles, bump into things, and always come back for more. Looking for someone who doesn't mind a little suction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate accepts 1-160 UTF-8 characters of non-whitespace text; fail
// loudly here instead of shipping an entry the scorer would list as 0.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
