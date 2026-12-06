# Bitcoin Closing Price on 7 December

[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/calebakinjomo/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/calebakinjomo/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the [Bitcoin Closing Price on 7 December](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) bounty on make.fun.

## The call

**Bitcoin closes 7 December at $45,493** — reclaiming the 4 December daily close as the 5 December capitulation low holds and short-covering lifts price back to that prior close.

The $45,493 figure is the 4 December daily close ($45,492.82) rounded to the dollar. After the sell-off from the 3 December close of $52,853.49, price bottomed at $42,000 on 4 December and $40,924.06 on 5 December, then held above that capitulation low — the setup for a short-covering bounce back to the prior close.

## How it works

`main.ts` is a deterministic program: no wall clock, no network at runtime. The price and reasoning are build-time constants derived from the named level (the 4 December daily close), and the program writes the entry text to `/output/entry.txt`, byte-identically on every run.

Run it with Node 22.18+:

```sh
node main.ts
```

`OUTPUT_DIR` (or `ENTRY_OUTPUT`) overrides the output directory for local validation.
