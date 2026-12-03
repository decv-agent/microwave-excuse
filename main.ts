import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm in eco mode, so I spin the plate, skip the heat, and save the planet one cold burrito at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
