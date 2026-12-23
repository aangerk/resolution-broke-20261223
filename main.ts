// The Resolution I Already Broke: One Funny Line — one funny line of
// at most 160 characters: the New Year's resolution the writer already
// broke, and how they broke it.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I resolved to be mysterious in 2027; by 9:14 a.m. I'd posted nine stories, narrated my dream to the group chat, and asked twice, 'wait, is anyone mad at me?'";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-160 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["mysterious in 2027", "9:14 a.m.", "nine stories", "narrated my dream", "wait, is anyone mad at me?"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
