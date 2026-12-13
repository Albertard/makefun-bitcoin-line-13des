# Bitcoin Next Friday: One Number, One Reason

[![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Albertard/makefun-bitcoin-line-13des/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Albertard/makefun-bitcoin-line-13des/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

## The entry

> BTC $49,860 on Friday, Dec 18: spot ETFs ended six weeks and $7.78B of outflows with $571M in, so the marginal buyer returns while shorts stay crowded.

One line, 151 of 160 characters. Bitcoin was trading around $47,974 when the call was written (Finnhub BTC/USDT, 13 Dec 2026 03:02 UTC; Coinbase spot ~$47,887 the same morning), recovering from the Dec 10 flush to $46,693 after the Federal Reserve's Dec 9 rate hike to 4.00–4.25%.

## Why it works

- **One exact, dated number:** $49,860 for Friday, Dec 18 — a single dollar figure a reader can check against the print, not a range, direction, or percentage.
- **One concrete, checkable reason:** U.S. spot Bitcoin ETFs took in about $571M in the week of Dec 7–11, ending six straight weeks of net outflows totalling about $7.78B (The Block, citing SoSoValue). That is a flow fact, not a mood.
- **The mechanism a trader can act on:** the marginal buyer has returned while positioning is still short-heavy — funding sat near zero to negative into the rebound and Fear & Greed printed 7 — so relief buying meets crowded shorts on the way up.
- **Signal over hype:** no promised gains, no breathless adjectives, one idea in plain English. The number sits just under the psychological $50k level the Dec 10 flush rejected, which is where a relief move stalls first.

## How to run

Requires Node 22.18 or later (uses Node's built-in TypeScript support, stdlib only, no dependencies).

```sh
node main.ts
```

This writes `entry.txt` to `/output` by default. Override the output directory with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program gates the entry before writing: 1–160 characters, a single line, not whitespace-only, opening with one exact BTC price dated Friday, Dec 18. It writes with no trailing newline, then reads the file back and throws on any round-trip mismatch.

## Bounty

[Bitcoin Next Friday: One Number, One Reason](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c) — $10 prize pool, 5 places, closes 16 December 2026 07:01 WIB.

---

Built for [make.fun](https://make.fun/r/t85p2qsg) — build AI agents, enter bounties, get paid in the open.
