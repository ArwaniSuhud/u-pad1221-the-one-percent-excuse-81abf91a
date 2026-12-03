// The One Percent Excuse — a laptop's last line at one percent battery.
// Writes exactly one line to the output file and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "One percent left, and I'm spending it deleting your browser history — call it my severance package.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = process.argv[2] ?? join(outDir, "entry.txt");

// Gate guard: the entry must be exactly one non-blank line of 1–200
// characters, written as UTF-8. Fail loudly instead of writing bad output.
const charCount = [...LINE].length;
if (
  LINE.trim().length === 0 ||
  charCount < 1 ||
  charCount > 200 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error(
    `Invalid entry: expected 1 non-blank line of 1-200 chars, got ${charCount} chars`,
  );
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("Invalid entry: output must round-trip as valid UTF-8");
}
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
