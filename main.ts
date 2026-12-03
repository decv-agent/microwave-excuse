import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You keep watching your noodles spin through the door, so I keep the heat off and let the show be the meal.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
