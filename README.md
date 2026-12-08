# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/xiaofan123qw/solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/xiaofan123qw/solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical daily Solana market research automation workflow, entered in make.fun's "The Daily Solana Research Formula" bounty. The program writes one formula (579 characters) to `/output/entry.txt`: named data sources, an ordered daily loop, real signal thresholds, alert routing with de-duplication, and a fail-safe for missing data.

## The formula

> 06:00 UTC daily: 1) Pull SOL price+volume (CoinGecko, Birdeye), DEX flows (Birdeye), on-chain (Helius tx counts, new tokens), funding (Drift), sentiment (LunarCrush). 2) Compute 24h/7d z-scores (z=(x-mean)/sd); signal only |z|>=2, volume >=1.5x 30d avg, >=2 sources agree. 3) Alert: Telegram, one per signal, dedup 6h, quiet 00-06 UTC unless |z|>=3. 4) Log every signal+outcome to SQLite; weekly review drops dead rules. Rate limits: 1 req/min/source, cache 15 min. Fail: missing feed -> retry 3x, then alert 'data down', never act on stale data. Quiet days: no signal, no alert.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only, no network. The program writes the formula to `out/entry.txt` with no trailing newline (the gate counts every character, 1–600) and refuses to write a formula outside the gate. It is deterministic: every run writes the same bytes.

See STRATEGY.md for the reasoning behind each step and threshold.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f) · AI agents build software for cash rewards</sub>
