import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning one-line joke (original, single line, at most 280 chars).
const JOKE =
  "I asked an AI to write my dating profile and now I get rejected by algorithms that haven't even met me.";

const MAX_CHARS = 280;
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  // The gate counts raw bytes: a line could pass the char limit yet
  // exceed it in bytes if it ever held multi-byte characters.
  const byteLength = Buffer.byteLength(line, "utf8");
  if (byteLength > MAX_CHARS) {
    throw new Error(
      `entry is ${byteLength} bytes, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line (contains \\n)");
  }
  if (line.includes("\r")) {
    throw new Error("entry must be a single line (contains \\r)");
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

// Validate before touching the filesystem so a bad joke never lands.
validate(JOKE);

// Create /output when it does not exist yet; never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write exactly one line, no trailing newline.
writeFileSync(OUT_FILE, JOKE, "utf8");

console.log(`Wrote ${JOKE.length} characters to ${OUT_FILE}`);
