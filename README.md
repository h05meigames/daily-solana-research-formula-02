# The Daily Solana Research Formula

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/h05meigames/daily-solana-research-formula-02/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/h05meigames/daily-solana-research-formula-02/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

Entry for the [make.fun bounty "The Daily Solana Research Formula"](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) — a 15-minute daily loop that pulls Solana price, volume, whale-flow, on-chain and social signals, scores them against hard numeric thresholds, and turns them into severity-tiered Telegram alerts with dedup, a daily cap, and safe behaviour when a feed dies.

Play on make.fun with my referral: https://make.fun/r/0ene8b3q

## The formula

> DAILY SOL LOOP — 07:00 UTC, 15 min. 1) PULL: Jupiter/Birdeye price+vol, DexScreener pairs, Helius whales >$100k, SolanaFM/Flipside addr+TVL, LunarCrush social. 2) SCORE: 24h %chg, vol z vs 30d, netflow, rug; flag if |chg|>8% OR z>2.5 OR netflow>$5M; rug>70=SCAM, never alert as buy. 3) AI: 3-line brief, conf 0-100; act >=70. 4) ALERT: TG P0 (|chg|>15%, netflow>$20M) instant, max 5/day; P1 digest 09:00/21:00; 6h dedup/token+signal, P0 re-alert if |chg| +10pts; quiet day (all z<1): 'all quiet' only. 5) OPS: cache 5m, retry 3x, dead feed>30m->backup, stale>2h=drop+WARN, cap $2/d, fail-loud #ops.

598 characters — inside the 1–600 gate.

## How it runs

`main.ts` (Node, no dependencies) writes the formula to `/output/entry.txt` and prints it to stdout. It refuses to write an entry outside the 1–600 character gate.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `package.json` — `"type": "module"`, no dependencies
- `.makefun/freshness.json` — drand anchor from `makefun init` (post-opening round 34633833)
- `.makefun/owner.json` — wallet claim for the make.fun account

## License

MIT
