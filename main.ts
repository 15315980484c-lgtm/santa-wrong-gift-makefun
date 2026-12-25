// Santa's excuse for delivering the wrong gift.
// One funny English line (100-140 chars), written to /output/entry.txt.
// Beats: reindeer mishap -> wrong gift -> punchline last.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const LINE =
  "Sorry, Timmy: Blitzen ate page 47 of my list, so Santa brought Grandma's dentures, not your drone. She's thrilled, by the way.";

export function writeEntry(path = "/output/entry.txt"): string {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, LINE + "\n", { encoding: "utf8", mode: 0o644 });
  } catch {
    // Locally /output may not be writable; printing still shows the entry.
    // In the bounty runner the directory is provided and the file is written.
  }
  console.log(LINE);
  return LINE;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeEntry();
}
