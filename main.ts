import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mum's nasi goreng tastes like home because she fries yesterday's cold rice in the sambal oil clinging to the wok, till the grains crackle, glisten, and wake us with chilli-garlic steam.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
