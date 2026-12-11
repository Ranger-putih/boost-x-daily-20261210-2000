// Entry program for the boost-x-daily-20261210-2000 bounty.
// The house reads POSTS.json from this repository and scores the X posts
// it names. This program only copies that list to the output directory,
// byte for byte, and exits cleanly.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

import { readFileSync } from "node:fs";

const posts = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}
for (const post of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post address: ${post}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
