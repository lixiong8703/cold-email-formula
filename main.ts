// Cold Email Formula — entry for make.fun.
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entry } from "./entry.ts";

// Self-check against the gate: UTF-8 text, 1-1000 characters, not only whitespace.
const chars = [...entry].length;
if (chars < 1 || chars > 1000) throw new Error(`entry length ${chars} outside 1-1000`);
if (entry.trim().length === 0) throw new Error("entry is only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
