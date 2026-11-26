// The 3AM Commit Message — make.fun entry program.
//
// Writes exactly one line — the funniest commit message an AI coding
// agent types at 3am after a long night of fixing its own bugs —
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. The line is a fixed string:
// the entry is the joke itself, not a generator.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 75 characters, well inside the 1-139 gate.
const LINE =
  "fix: removed the TODO comment. it is later now. it is 3am and i am the TODO";

// Fail loudly rather than ever writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 139 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-139 non-blank`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
