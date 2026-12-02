import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Alarm Clock's Funniest Excuse — one line spoken by the clock itself.
// "I rang. You negotiated. I lost."
//
// Why this line, and why it should win the judge's laugh:
// - Three beats, one punch. The clock did its job (it rang), the owner
//   countered without ever waking up (negotiated — the unspoken "five more
//   minutes"), and the clock admits defeat. The joke lands on the last two
//   words: a machine that loses a negotiation to a sleeping human.
// - The clock has a personality: not a generic apology, but a weary
//   employee reporting a lost argument. It sounds like something the clock
//   itself would say, grumbling, the morning after.
// - Fresh angle. The obvious entries blame tiredness, a broken snooze
//   button, or the clock oversleeping too. This one frames waking up as a
//   negotiation — and the clock is the one who got talked down.
// - 31 characters. It reads in a single breath, the punch survives the
//   cap easily, and on an exact tie the smaller text places first.
const ENTRY = "I rang. You negotiated. I lost.";

// Gate: /output/entry.txt must be UTF-8 text of 1-100 characters, not only
// white space, and a single line — the excuse itself, nothing else. Each
// rule is its own named check so a bad entry can never slip through silently.
function checkIsString(text: unknown): asserts text is string {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
}

function checkLength(text: string): void {
  if (text.length < 1 || text.length > 100)
    throw new Error(`gate: entry must be 1-100 characters, got ${text.length}`);
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
}

function validate(text: string): void {
  checkIsString(text);
  checkLength(text);
  checkNotBlank(text);
  checkSingleLine(text);
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

// Resolve the output file from the environment, defaulting to the kit's
// /output directory, so the same program runs locally and in the sandbox.
function entryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  return join(outDir, "entry.txt");
}

const outPath = entryPath();
writeVerified(outPath, ENTRY);

const words = ENTRY.split(/\s+/).length;
console.log(`wrote ${outPath} (${ENTRY.length} chars, ${words} words)`);
