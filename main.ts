// btc-ai-2027-line: writes one honest, checkable prediction about Bitcoin
// and AI agents in 2027 to entry.txt. Node-only APIs; paths resolved from
// import.meta.url. The program writes exactly one line of text.
// Validation: the LINE constant below is exactly 183 characters, inside
// the competition gate of 1 to 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "By the end of 2027, Bitcoin trades above $100,000 and AI agents place most retail crypto trades — I would bet the agents are faster than us, and the price follows liquidity, not hype.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
