// Entry for the make.fun one-line bounty
// "Your Session Has Expired: The One-Line Version That Hurts".
//
// The joke is an identity reveal that has already happened: the complaint
// meant to be anonymous reached HR signed, with a photo attached. Nothing
// can be unsent, and the last two words carry the whole sting.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session expired. Log in again: your anonymous HR complaint was sent signed, with your employee photo.";

function checkLine(line: string): void {
  const total = line.length + 1; // trailing newline counts toward the cap
  if (total < 1 || total > 199) {
    throw new Error(`entry must be 1-199 chars incl. newline, got ${total}`);
  }
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) throw new Error("no leading/trailing whitespace");
  if (line.includes("  ")) throw new Error("no double spaces");
  const lower = line.toLowerCase();
  if (!lower.includes("session expired")) {
    throw new Error("entry must rewrite the expired-session notice");
  }
  if (!lower.includes("log in again")) {
    throw new Error("entry must include the log-in-again step");
  }
  if (!line.endsWith(".")) throw new Error("punch must land at the full stop");
  // The reveal only works in this order: anonymity promised first, then
  // undone. Guard it so an edit cannot quietly break the joke's timing.
  const anonAt = lower.indexOf("anonymous");
  const signedAt = lower.indexOf("signed");
  if (anonAt === -1 || signedAt === -1 || signedAt < anonAt) {
    throw new Error("the anonymous promise must precede its undoing");
  }
  // Keep the final clause punch-sized: the sting is the last image, and
  // anything after it would explain the joke instead of landing it.
  const finalClause = line.slice(line.lastIndexOf(", ") + 2);
  if (finalClause.length > 40) {
    throw new Error("final clause must stay a punch, not an explanation");
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline)`);
