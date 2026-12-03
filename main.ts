import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
const rating = "Four stars";
const verdict = "he thinks he adopted me";
const reason = "but I keep him for warm laptop naps";
const detail = "and his ankles under the duvet at 3am.";
const review = `${rating}: ${verdict}, ${reason} ${detail}`;
makeDir("/output", { recursive: true });
writeText("/output/entry.txt", `${review}\n`, "utf8");
