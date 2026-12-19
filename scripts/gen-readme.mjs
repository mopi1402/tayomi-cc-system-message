// The README's picture: the real notice, turned into an SVG by @tayomi/term2svg. Manual, never part of a check.
//
//   pnpm build && node scripts/gen-readme.mjs <font file or directory>
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { BOLD, DIM, RESET, sgr } from "@tayomi/utils/ansi";
import { notice } from "../dist/index.js";

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = path.join(REPO, "docs", "images", "notice.svg");
const FONT = process.argv[2];
if (!FONT) throw new Error("usage: node scripts/gen-readme.mjs <font file or directory>");

const ACCENT = sgr("1;38;5;208");
/** Ends bold and dim alone: a full reset inside a row would cancel the host's own colour to the border. */
const PLAIN = sgr("22");

const drawn = notice(`⚠  ${ACCENT}my plugin · backend unreachable${RESET}`, [
  `${BOLD}the tracing backend is down${PLAIN} ${DIM}(no trace is stored)${PLAIN}`,
  `${DIM}localhost:8000 did not accept a connection${PLAIN}`,
  null,
  `${BOLD}start the backend${PLAIN}, then reload.`,
]);

const run = spawnSync("npx", ["--yes", "@tayomi/term2svg", "--font", FONT, "--quiet", "-", TARGET], { input: drawn, stdio: ["pipe", "inherit", "inherit"] });
process.exit(run.status ?? 1);
