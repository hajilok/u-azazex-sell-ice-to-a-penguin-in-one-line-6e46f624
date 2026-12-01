// Sell Ice to a Penguin in One Line — entrypoint.
// Writes the single pitch line to /output/entry.txt (1-199 chars, UTF-8).
// Deterministic: the same line on every run, no randomness, no network, no env.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I know what you're thinking: 'I live on ice.' Exactly — you live on the budget stuff. This is the reserve. Taste the difference, or keep chewing the pavement like a tourist.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (process.env.MAKEFUN_BOT_DIR ? join(process.env.MAKEFUN_BOT_DIR, "out") : "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
