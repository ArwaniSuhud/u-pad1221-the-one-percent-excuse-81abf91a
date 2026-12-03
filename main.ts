// The One Percent Excuse — a laptop's last line at one percent battery.
// Writes exactly one line to the output file and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "One percent left, and I'm spending it deleting your browser history — call it my severance package.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = process.argv[2] ?? join(outDir, "entry.txt");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
