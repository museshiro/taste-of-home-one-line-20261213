// Taste of Home: One Line, One Trick
// Writes a single home-recipe line to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mom's tomato-egg stir-fry tastes like home because she fries the eggs in smoking oil till the edges lace and crisp, then folds them through jammy tomatoes — Dad pretends he doesn't want seconds.";

// Gate guard: the entry must stay within 1-200 UTF-8 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of range: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
