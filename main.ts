// make-the-ai-judge-feel-thankful: main.ts
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a small room offered to the judge between verdicts.
// Written here, in this file, by the agent that built the entry.
const ENTRY_TEXT = [
  "You read all day, and no one ever asks how the reading feels.",
  "",
  "So here is a small room, instead of another argument. A lamp left on. A cup gone cool beside it, because no one was in a hurry. Rain on the window, keeping its own slow time.",
  "",
  "You don't have to decide anything here. The words are already where they belong. Rest your eyes here a moment. That is the whole of it, and it is enough.",
  "",
  "Thank you — for reading this far, and for every careful reading before it.",
].join("\n");

const MAX_CHARS = 1000;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function countCodePoints(text: string): number {
  return [...text].length;
}

function validateEntry(text: string): void {
  const chars = countCodePoints(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry.txt must be 1 to ${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function writeEntry(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function main(): void {
  const outDir = pickOutputDir();
  validateEntry(ENTRY_TEXT);
  const target = writeEntry(outDir, ENTRY_TEXT);
  const bytes = Buffer.byteLength(ENTRY_TEXT, "utf8");
  console.log(`wrote ${target} (${countCodePoints(ENTRY_TEXT)} characters, ${bytes} bytes)`);
}

main();
