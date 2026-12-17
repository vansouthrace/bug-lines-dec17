// Self-Incriminating Bug Lines entry.
//
// Joke structure: the first clause is a perfectly reasonable bug report
// (the fridge app keeps warning that the door is open). The second clause
// quietly confesses that the reporter caused it on purpose, for a reason
// that sounds logical for half a second and then collapses: propping a
// fridge open to cool the kitchen. The app is working exactly as designed;
// the reporter is the bug. The turn lands on the last few words, and the
// reporter never notices anything is wrong with their reasoning, which is
// what makes it read as a genuine subject line rather than a told joke.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Fridge app won't stop warning door is open; I propped it open to cool the kitchen";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
