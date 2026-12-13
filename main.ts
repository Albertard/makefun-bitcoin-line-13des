// Bitcoin Next Friday: One Number, One Reason
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// One exact BTC/USD number for Friday, Dec 18, 2026, plus the single
// sharpest reason: U.S. spot ETF flows just turned after six weeks out.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $49,860 on Friday, Dec 18: spot ETFs ended six weeks and $7.78B of outflows with $571M in, so the marginal buyer returns while shorts stay crowded.";

// Gate from the kit rules: UTF-8 text of 1 to 160 characters, not only
// white space. The brief also wants one exact dated dollar figure and
// one reason, on a single line, so guard those too.
function gate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/^BTC \$\d{2},\d{3} on Friday, Dec 18: /.test(text)) {
    throw new Error("entry must open with one exact BTC price dated Friday, Dec 18");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips: the file on disk must be exactly ENTRY,
// with no trailing newline added.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
