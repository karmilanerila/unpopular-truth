// One Sentence, One Unpopular Truth — make.fun entry.
// Writes one brutally honest sentence to /output/entry.txt.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: inbox zero as a sham — the same three emails shuffled into a
// folder called "later" since 2019. Specific object (the "later" folder),
// concrete scene (the inbox-zero ritual), surprising mechanism (nothing is
// ever done, only moved), with exact numbers (three emails, 2019).
const LINE =
  "Inbox zero is not productivity, it is you moving the same three emails into a folder called 'later' since 2019.";

// The gate: entry.txt must be UTF-8 text of 1 to 200 characters, exactly
// one sentence, not only whitespace. Fail loudly instead of shipping a
// line the sealed scorer would refuse.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1-200 characters`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  chmodSync(target, 0o644);
  // Read back what the grader will read: the file must be byte-identical
  // to the validated line, every run, with no trailing newline or padding.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt round-trip mismatch");
  }
}

main();
