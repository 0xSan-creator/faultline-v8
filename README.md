# FAULTLINE V8

A 14-second browser replay by [San](https://x.com/0_xSan). Open [index.html](index.html) locally. See [setup](SETUP.md) and the [rebuild prompt](PROMPT.md).

## What the numbers mean

This is a scripted interface demo. The prices, fills and outcomes are synthetic. No exchange, model API, wallet or live capital is involved. The three characters represent rules, not trained models. The results do not establish trading performance.

The clock covers 07:00–19:00 UTC. The animation opens at 08:05 with the first 13 intervals already recorded. The ledger starts at $50.00 and ends at $45,517.57, a change of +$45,467.57. There are 129 closed trades, 98 wins, 31 losses and 15 stops. The worst loss is $740.76.

## Follow a decision

* Nyx scores eight markets every five minutes. Flow, depth and trend carry weights of 45%, 30% and 25%. Round to the nearest whole number. 259 of 1,152 checks scored at least 65.
* Ivo takes the highest score only if it reaches 65 and depth reaches 24. The other 1,023 checks include lower-ranked candidates. Each accepted position has six times the starting equity of that interval in notional exposure.
* Rook closes a long at 99.5% of entry if the candle low touches the stop. Otherwise it exits at the candle close. The ledger assumes perfect fills, fractional units and zero fees, funding and slippage. It ignores liquidation.

The SOL event at 00:10.5 is recorded at 16:20 UTC. Entry $151.89, stop fill $151.13, candle close $138.37. The stop cost $621.64. Calculations use unrounded prices before rounding each result to cents.

## How the replay was staged

Seed 842 drives a deterministic generator. The script adds 1.43 percentage points to the leading market's return in each of the first 32 bars. It overrides SOL at bar 112 and LINK at bar 144, setting their scores and price movements. These choices deliberately shape the balance curve. The two charts stay pinned to SOL and BTC. Other markets appear in the monitor and log.

The [audit script](audit.cjs) exports all candle inputs, rankings and decisions. All graphics are drawn on Canvas using system fonts. No third-party artwork or music is bundled.
