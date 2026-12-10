// Your Session Has Expired: The One-Line Version That Hurts — one line,
// at most 199 characters: the expired-session notice rewritten to hurt.
// Writes the line to entry.txt in the output directory and nothing else.
//
// Mechanism: the system kept exactly one version of a 1 a.m. text — draft
// one. The setup promises recovery of the text rewritten nine times to
// sound over it; the final quoted words prove the opposite. It sharpens
// the field's strongest family (a specific human document lost to the
// login screen) while landing its punch in two quoted words, where the
// leading apology entry needs a full final clause to land its own.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session expired. Log in again to recover the text you rewrote nine times at 1 a.m. to sound over it. Only draft one survived: 'u up?'";

function validateLine(line: string): void {
  const total = line.length + 1; // trailing newline counts toward the gate
  if (total < 1 || total > 199) {
    throw new Error(`entry.txt must be 1-199 characters incl. newline, got ${total}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry.txt must be a single line");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline)`);
