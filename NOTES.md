# Bitcoin Price Call v3 — build notes

## Entry
"$47,600 on 5 Dec 21:00 WIB. The $52,548 to $42,615 flush is $9,933; a 50% retrace is $47,581, and $100B of capitulation volume with Fear & Greed at 9 says the flush is exhausted. Invalid: an hourly close below $43,000."
(218 characters, 1 line, gate 1–280.)

## Live market (checked 5 Dec 2026, 09:21 WIB / 02:21 UTC, CoinGecko + alternative.me)
- BTC $44,461, −14.81% in 24h. 24h low $42,615, 24h high $52,548. 24h volume $100.32B.
- Fear & Greed 9/100 (Extreme Fear, was 6 yesterday). Binance API unreachable from this host; CoinGecko + F&G used.
- v2's target ($47,800) is now ABOVE the live price while its reasoning ("sellers dominate") points down — internally incoherent. Its cited low ($50,091) is stale: the real 24h low is $42,615. Its invalidation ($52,000 reclaim) sits 17% above spot.

## Why this number
- Flush range $52,548 → $42,615 = $9,933. 50% retrace = $42,615 + $4,966.50 = $47,581.50 → call $47,600.
- The three beats (winner-analysis pattern): setup (one number + time) → escalation (flush arithmetic + $100B capitulation volume + Fear & Greed 9) → reframe in the last clause (sharp invalidation: hourly close below $43,000, i.e. a new low kills the bounce thesis).
- Neighbours R2 #648–658 split bounce ($52–55k) vs bearish drift ($43,750); v2's $47,800 sat in the middle with contradictory reasoning. This call picks a side (bounce) with arithmetic that derives the number.

## Candidates tested (all 1 line, 1–280 chars)
- A (WINNER): $47,600, 50% retrace — 218 chars.
- B: $42,900, retest the $42,615 low — 210 chars.
- C: $41,500, break the low — 215 chars.
- D: $46,400, 38.2% retrace to $46,409 — 176 chars.
- V2 (current entry): $47,800 — 220 chars.

## Advisor ranking (5-way, judge brief from competition.yaml)
- Groq: WINNER A (A, D, V2, B, C).
- OpenRouter glm (judge route): no emitted ranking (4000 tokens on reasoning); trace leans A/D top, V2 last.
- Nvidia NIM (judge model): no emitted ranking (5000 tokens on reasoning); trace says "I'll put A first", V2's invalidation far/meaningless.
- Cloudflare: WINNER V2 (V2, A, D, B, C) — shallow, missed the staleness.
- OVHcloud: no emitted ranking; trace says V2 weakest, A vs D debated.
- Cohere: WINNER V2 (V2, A, B, D, C) — shallow, missed the staleness.

## Head-to-head vs v2 (gate: #1 at Nvidia + 2–0 at the judge model)
- A vs V2, OpenRouter glm, A first: A wins, margin 3.
- A vs V2, Nvidia NIM, A first: A wins, margin 3.
- A vs V2, OpenRouter glm, V2 first: A wins (as B), margin 3.
- A vs V2, Nvidia NIM, V2 first: A wins (as B), margin 3.
- → A beats v2 4/4 legs, both routes, both orders. No position bias.
- D vs V2 (backup, OpenRouter only): D wins both orders, margins 4 and ~2–3.
- GATE LOLOS: A is #1 at the judge model per the Nvidia trace + OpenRouter trace + Groq #1, and beats v2 2–0 (4–0) head-to-head.

## Repo
- main.ts written fresh in 2 messages (thinking_revised); structure/comments are my own, not a copy of v2.
- Files: main.ts, entry.txt, README.md (linked badges, official format), package.json, LICENSE, NOTES.md, .makefun/owner.json (57 bytes).
- Validation: `node main.ts` with MAKEFUN_OUTPUT_DIR set, output byte-identical to entry.txt (see parent verification).
