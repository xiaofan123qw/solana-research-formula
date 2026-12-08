// The Daily Solana Research Formula
// Writes one daily Solana research workflow formula (<=600 chars) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "06:00 UTC daily: 1) Pull SOL price+volume (CoinGecko, Birdeye), " +
  "DEX flows (Birdeye), on-chain (Helius tx counts, new tokens), " +
  "funding (Drift), sentiment (LunarCrush). " +
  "2) Compute 24h/7d z-scores (z=(x-mean)/sd); signal only |z|>=2, volume >=1.5x 30d avg, " +
  ">=2 sources agree. " +
  "3) Alert: Telegram, one per signal, dedup 6h, quiet 00-06 UTC unless |z|>=3. " +
  "4) Log every signal+outcome to SQLite; weekly review drops dead rules. " +
  "Rate limits: 1 req/min/source, cache 15 min. " +
  "Fail: missing feed -> retry 3x, then alert 'data down', never act on stale data. " +
  "Quiet days: no signal, no alert.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-600 characters: fail loudly instead of shipping an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 600) {
  throw new Error(
    `formula is ${FORMULA.length} characters, outside the 1-600 gate`,
  );
}
// No trailing newline: the gate counts every character, 1-600.
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
process.stderr.write(
  `solana-research-formula: wrote ${join(outDir, "entry.txt")} (${FORMULA.length} chars)\n`,
);
