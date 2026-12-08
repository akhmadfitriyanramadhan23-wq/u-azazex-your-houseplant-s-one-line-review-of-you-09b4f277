// main.ts — "Your Houseplant's One-Line Review of You"
// make.fun bounty u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277 ($2).
// Writes the houseplant's one-line review of its caretaker, in the plant's
// own voice, to /output/entry.txt. Node 22 stdlib only, deterministic.
// Three beats: (1) rating + the watering-apology routine, (2) the moving
// habit and the drowned holiday, (3) the brown tips as the closing image.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Two stars. You water me only when I droop, apologise out loud, then move me again for 'better light.' Three windowsills, one drowned holiday, and my brown tips now match your throw pillows. — Fern";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
