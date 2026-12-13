import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mum's nasi goreng tastes like home because she fries yesterday's rice in sambal oil in the wok until it crackles and smells wonderful.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
