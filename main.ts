import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I retired from heating, but the turntable still clocks in, so your burrito takes the scenic route and stays cold right in the middle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
