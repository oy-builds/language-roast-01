// One-Line Language Roast — TypeScript roast.
// Writes a single roast line (<= 160 chars) to <output-dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, else argv[2], else "/output".
// Never uses process.cwd() as the output dir; never exits non-zero
// just because argv[2] is missing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "TypeScript: JavaScript with a permission slip \u2014 it makes you declare every type, then lets you write `any` and lie on the form anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
