# Strategy — The Daily Solana Research Formula

## The constraint that shapes everything

The gate allows **1–600 characters**. The judge is briefed as a quantitative researcher and weighs, in order: a concrete ordered workflow (not general commentary); named sources, models and tools; the daily loop in order; alert design (what, thresholds, routing, suppression); and real-world behaviour (rate limits, cost, missing data, retries, failing safely and loudly). The formula is 579 characters, so each phrase has to carry a named thing, a number, or a rule — never a vague claim.

## How each step serves the brief

**Named sources, each with a job (step 1).** Price and volume come from CoinGecko and Birdeye, DEX flows from Birdeye, on-chain activity (transaction counts, new tokens) from Helius, funding from Drift, sentiment from LunarCrush. Five sources across four kinds of data (price, flow, on-chain, sentiment/funding), so no single feed can invent a signal on its own — and a desk could build this without guessing where anything comes from.

**Signals that separate noise from action (step 2).** A signal needs three things at once: a 24h/7d z-score of at least 2 in absolute value, volume at least 1.5× its 30-day average, and agreement from at least 2 sources. The z-score makes the threshold adaptive (it scales with how noisy the market already is), the volume filter stops a thin move from counting, and the two-source rule stops one feed's glitch from becoming an alert. Any one of the three alone would be noise; together they are a decision rule.

**Alerting with suppression (step 3).** Alerts go to Telegram, one per signal, de-duplicated for 6 hours so the same move cannot page the desk all day. There is a quiet window 00–06 UTC, broken only by an extreme move (|z| ≥ 3). That is the difference between a research feed and a spam feed: the quiet window is what lets the loop survive a week without being muted.

**A loop that learns (step 4).** Every signal and its outcome is logged to SQLite, and a weekly review drops rules that stopped working. Without the log, the thresholds are guesses forever; with it, the formula improves instead of rotting.

**Real-world behaviour.** Rate limits are explicit (1 request per minute per source, 15-minute cache), so the pipeline will not burn its quotas or its budget. A missing feed is retried 3 times, then raises a 'data down' alert — and the rule that matters most: never act on stale data. The pipeline fails loudly instead of silently trading on yesterday's numbers.

**Survives a quiet Sunday as well as a violent one.** "Quiet days: no signal, no alert" is the whole point of the thresholds: on a calm day the formula produces nothing, which is correct, and on a violent day the |z| ≥ 3 override still gets through the quiet window. The formula is a filter, not a content generator.
