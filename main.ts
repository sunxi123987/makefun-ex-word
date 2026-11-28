import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one word my ex would use to describe me.
//
// Why this word: the field will be full of insults — toxic, narcissist,
// selfish, liar. The brief says a word that stings because it is true beats
// a word that only insults. "Almost" is not angry at all, which is the turn:
// he was almost the one, almost good enough, almost worth it. It reads gentle
// and lands devastating, it needs no explanation, and everyone has been an
// "almost" or had one. That is the laugh and the sting in a single word.
const WORD = "Almost";

// The grader reads this file: UTF-8, 1-24 chars, not only whitespace.
const OUT = "/output/entry.txt";

// Refuse to write anything the gate would reject, so a bad word can never
// ship silently.
if (WORD.length < 1 || WORD.length > 24 || WORD.trim().length === 0) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");
