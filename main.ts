// Bitcoin Price Call v3 — writes the judged one-number call to the output
// directory. The grader runs `node /bot/main.ts` from cwd `/` with the repo
// mounted read-only at /bot, so paths come from this file's own URL (or the
// MAKEFUN_BOT_DIR override), never from the working directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = process.env.MAKEFUN_BOT_DIR ?? here;
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const text = readFileSync(resolve(repoRoot, "entry.txt"), "utf8");
const body = text.trim();
if (body.length === 0 || body.length > 280) {
  throw new Error("entry.txt must hold 1-280 non-space characters");
}
mkdirSync(outputRoot, { recursive: true });
writeFileSync(resolve(outputRoot, "entry.txt"), text, "utf8");
