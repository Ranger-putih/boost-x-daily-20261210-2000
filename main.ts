// Entry program for the boost-x-daily-20261210-2000 bounty.
// The house reads POSTS.json from this repository and scores the X posts
// it names. This program only copies that list to the output directory,
// byte for byte, and exits cleanly.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
