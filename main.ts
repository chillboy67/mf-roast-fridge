import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one laugh: the entry is exactly this roast and nothing else.
const line =
  "My fridge hums all night like it's proud of a job that consists entirely of keeping my leftovers colder than my social life.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
