import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I pay for 1 gigabit, but it only reaches the chair touching the router — I don't have Wi-Fi, I have a very expensive leash.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
