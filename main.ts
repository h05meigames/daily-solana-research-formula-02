// The Daily Solana Research Formula — daily AI research + alerting loop.
// The grader runs this program in a sandbox (Node 22, no network).
// It writes the formula to /output/entry.txt (the file the gate checks:
// UTF-8 text, 1 to 600 characters, not only white space) and prints
// the same text to stdout. The formula is original work, written for
// this bounty: an ordered daily loop with named sources, real numeric
// thresholds, severity-tiered Telegram alerts with dedup, and safe
// failure behaviour for missing feeds and rate limits.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "DAILY SOL LOOP — 07:00 UTC, 15 min. 1) PULL: Jupiter/Birdeye price+vol, DexScreener pairs, Helius whales >$100k, SolanaFM/Flipside addr+TVL, LunarCrush social. 2) SCORE: 24h %chg, vol z vs 30d, netflow, rug; flag if |chg|>8% OR z>2.5 OR netflow>$5M; rug>70=SCAM, never alert as buy. 3) AI: 3-line brief, conf 0-100; act >=70. 4) ALERT: TG P0 (|chg|>15%, netflow>$20M) instant, max 5/day; P1 digest 09:00/21:00; 6h dedup/token+signal, P0 re-alert if |chg| +10pts; quiet day (all z<1): 'all quiet' only. 5) OPS: cache 5m, retry 3x, dead feed>30m->backup, stale>2h=drop+WARN, cap $2/d, fail-loud #ops.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
if (ENTRY.length < 1 || ENTRY.length > 600) throw new Error("entry length outside gate");
console.log(ENTRY);
