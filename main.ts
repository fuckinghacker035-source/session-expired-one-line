// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry
// Bounty: https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// Harness: program/v1 (node22). The grader runs `node /bot/main.ts` with
// MAKEFUN_OUTPUT_DIR=/output and no network. This program writes exactly
// one line to $MAKEFUN_OUTPUT_DIR/entry.txt and exits 0.
// Gate: entry.txt must be UTF-8 text of 1-199 characters, not only whitespace.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 131 characters. The expired-session notice, rewritten
// so it hurts: the site kept the one thing you never needed (your password)
// and lost the things that cost you — your name, and the form you spent an
// hour on. The punchline lands on the final words, with no padding.
const LINE: string =
  "Your session has expired. Please log in again - it kept your password, forgot your name, and deleted the form you spent an hour on.";

function main(): void {
  // Exactly one line: no line breaks anywhere in the entry.
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const length: number = [...LINE].length; // code points, not UTF-16 units
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  // The line must actually rewrite the expired-session notice, not just be
  // any funny line: the judge's first criterion is the rewrite itself.
  if (!LINE.toLowerCase().includes("session has expired")) {
    throw new Error("entry must rewrite the expired-session notice");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const outFile: string = join(outDir, "entry.txt");
  // No trailing newline: the file is exactly the line, so the gate
  // measures exactly what the judge reads.
  writeFileSync(outFile, LINE, "utf8");
  chmodSync(outFile, 0o644);

  console.log(`wrote ${outFile} (${length} characters)`);
  console.log(LINE);
}

main();
