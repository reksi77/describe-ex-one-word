// Describe Your Ex in One Word — make.fun program/v1 entry.
// Writes exactly one word to /output/entry.txt: "spam".
//
// The verdict: an ex is unsolicited bulk mail. It arrives uninvited,
// you never asked for it, it goes straight to the junk folder,
// deleted unread. No caption needed — the word is the whole joke.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "spam";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: the sealed scorer requires UTF-8 text of 1-111 characters,
// not only white space. Count code points, not bytes or UTF-16 units.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 111) {
  throw new Error(`word must be 1-111 characters, got ${chars.length}`);
}
if (!/^\S+$/.test(WORD)) {
  throw new Error("entry must be exactly one word with no whitespace");
}
if (WORD.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, WORD, "utf8");
// Self-check: what was written must round-trip byte-identically, with
// no trailing newline and no trailing whitespace smuggled in — the gate
// counts every character, so a stray newline would still pass the gate
// but would weaken the entry (and the word must arrive exactly as is).
const written = readFileSync(outFile, "utf8");
if (written !== WORD) {
  throw new Error("entry.txt does not match the intended word");
}
if (written.endsWith("\n") || written.endsWith(" ")) {
  throw new Error("entry.txt must not end with a newline or a space");
}
console.log(`wrote ${chars.length} characters to ${outFile}`);
