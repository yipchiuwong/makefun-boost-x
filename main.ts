// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261216-2000). The entry itself is the four X posts named in
// POSTS.json, each quoting or replying to a different @makefunai post with the
// account's play code in its own words, and a like on each target post.
// This program only has to copy POSTS.json from the repository root to
// /output/POSTS.json and exit 0 (Node 22, standard library only).
//
// Local check: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
