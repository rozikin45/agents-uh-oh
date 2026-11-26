// The Agent's Uh-Oh — make.fun entry.
// Writes exactly one word to /output/entry.txt: the word an agent says
// when it has no idea what to do. Deterministic: the same word, byte for
// byte, on every run, from any working directory.
import { mkdirSync, writeFileSync } from "node:fs";

// One word, 8 characters. An agent caught mid-task admitting it was
// faking confidence all along — a confession, not an error message.
const WORD = "bluffing";

// The gate wants UTF-8 text of 1 to 99 characters, not only whitespace,
// and the task wants exactly one word — no spaces, no newline attached.
if (WORD.length < 1 || WORD.length > 99 || WORD.trim().length === 0) {
  throw new Error("entry word fails the 1-99 character gate");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no whitespace");
}

// No trailing newline: the file holds exactly the word, nothing else.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
