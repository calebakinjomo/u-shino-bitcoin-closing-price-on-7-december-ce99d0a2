// Bitcoin Closing Price on 7 December — make.fun entry.
//
// The program is fully deterministic: no wall clock, no network at runtime.
// The price call and its reasoning are build-time constants, derived below
// from the named level (the 4 December daily close), and the program writes
// the same entry text to /output/entry.txt on every run.

// Build-time market constants (verified at build time, 2026-12-06 ~01:15 UTC):
//   - 4 December daily close (MEXC BTC/USDT): $45,492.82
//     (open $52,853.49, high $53,631.27, low $42,000.00, close $45,492.82)
//   - 5 December capitulation low: $40,924.06; 5 December close: $43,081.79
//   - Spot at build time (CoinGecko): $43,112 (-3.12% 24h), holding above
//     the 5 December low after the sell-off from the 3 December close
//     of $52,853.49.
// The call: price reclaims the 4 December daily close by 7 December as the
// 5 December capitulation low holds and short-covering lifts price back to
// that prior close.
const DEC4_CLOSE_USD: number = 45492.82;

// The price call is the 4 December daily close, rounded to the dollar.
const PRICE_USD: number = Math.round(DEC4_CLOSE_USD); // 45493

// Pure builder: formats the entry from a validated whole-dollar price.
function buildEntryText(priceUsd: number): string {
  if (!Number.isInteger(priceUsd) || priceUsd <= 0) {
    throw new Error(`Invalid derived price: ${priceUsd}`);
  }
  return (
    `Bitcoin closes 7 December at $${priceUsd.toLocaleString("en-US")}, ` +
    `reclaiming the 4 December daily close as the 5 December capitulation ` +
    `low holds and short-covering lifts price back to that prior close.`
  );
}

const ENTRY_TEXT: string = buildEntryText(PRICE_USD);

function main(): void {
  // Output directory: /output by default; override with OUTPUT_DIR or
  // ENTRY_OUTPUT for local validation runs.
  const outDir: string =
    process.env.OUTPUT_DIR ?? process.env.ENTRY_OUTPUT ?? "/output";
  const fs = require("node:fs");
  const path = require("node:path");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath: string = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY_TEXT, "utf8");
}

main();
