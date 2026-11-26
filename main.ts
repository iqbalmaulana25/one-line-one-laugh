// One Line, One Laugh
// Writes a single funny line (any topic, 1..140 chars) to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told my smart fridge I'm on a diet, so now it locks the ice cream behind the vegetables and snitches to my fitness app.";

// Gate guard: the sealed scorer only accepts a single line of
// 1..140 characters (counted with the trailing newline written here).
if (line.includes("\n") || line.trim().length === 0 || line.length + 1 > 140) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
