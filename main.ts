import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My mum's nasi goreng tastes like home because she fries yesterday's cold rice in the sambal oil still clinging to the wok, till every grain crackles, shines, and wakes the whole house.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
