import { mkdirSync, writeFileSync } from "node:fs";

// The last words of a phone battery at 1%, spoken to its owner
// right before the screen goes black. One line, nothing else.
const ENTRY =
  "Nobody is coming to save me. The charger is three feet away and you are still reading this.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
