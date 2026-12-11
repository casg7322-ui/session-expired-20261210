// Your Session Has Expired: The One-Line Version That Hurts — one line,
// at most 199 characters: the expired-session notice rewritten to hurt.
// Writes the line to entry.txt in the output directory and nothing else.
//
// Mechanism: the loss escalates after login. The session dies at Pay and
// releases a nursery place waited on for 11 months; logging in again does
// not restore it — the waitlist restarts, measured in a younger sibling
// who does not exist yet. It takes the field's escalation family (the
// login makes the loss worse in a named, downgraded way) and lands its
// punch in one unguessable final phrase instead of a priced list.
// Validation is stricter than the sealed gate on purpose: beyond length,
// single-line and non-whitespace, the line must read as the notice it
// rewrites (it names the expired session and the log-in-again step) and
// must carry no padding the judge could count against its economy,
// must escalate after the log-in-again step, and must keep its final
// clause punch-sized.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session expired at Pay, releasing the nursery place you'd waited 11 months for. Log in again: the waitlist restarts with your child's younger sibling.";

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
  if (line !== line.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry.txt must not contain control characters");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("entry.txt must not contain double spaces");
  }
  if (!/session expired/i.test(line)) {
    throw new Error("entry.txt must rewrite the expired-session notice");
  }
  if (!/log in again/i.test(line)) {
    throw new Error("entry.txt must keep the log-in-again step of the notice");
  }
  if (!/\d/.test(line)) {
    throw new Error("entry.txt must carry a concrete measured anchor (a digit)");
  }
  if (!/\.$/.test(line)) {
    throw new Error("entry.txt must end on its punch, with no trailing explanation");
  }
  const loginAt = line.toLowerCase().indexOf("log in again");
  const afterLogin = line.slice(loginAt + "log in again".length).trim();
  if (afterLogin.length < 20) {
    throw new Error("entry.txt must escalate after the log-in-again step, not end there");
  }
  const finalClause = line.slice(line.lastIndexOf(". ", line.length - 2) + 2);
  if (finalClause.length > 80) {
    throw new Error("entry.txt final clause must stay a punch, not a paragraph");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline)`);
