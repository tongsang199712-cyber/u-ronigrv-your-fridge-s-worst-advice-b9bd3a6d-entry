// Your Fridge's Worst Advice
//
// The joke: a washing machine's terrible advice, delivered as honest
// help — wash everything on hot. The twist reframes the damage as a
// favour: if your favourite sweater shrinks, it was clearly too big
// for your ambitions anyway. One appliance's voice, one lean line,
// and a surprise instead of a worn milk-or-wifi gag.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "Wash everything on hot — if your favourite sweater shrinks, it was clearly too big for your ambitions anyway.";

function main(): void {
  // Length gate: the entry line must be 1-280 characters.
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`Line length ${LINE.length} is outside the 1-280 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  if (readBack.trim() !== readBack) {
    throw new Error("Verification failed: file must not have leading or trailing whitespace");
  }

  console.log(`Verified: ${readBack.length} characters, ${Buffer.byteLength(readBack, "utf8")} bytes`);
  console.log(readBack);
}

main();
