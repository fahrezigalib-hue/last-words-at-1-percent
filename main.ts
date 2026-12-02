// Last Words at 1 Percent — one line: a phone's farewell as its battery hits 1%.
// The entry line is assembled from two parts so the file's final form is a
// deliberate composition, then written to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "If this is the end, tell my charger I loved it — ";
const LINE_B = "and delete my search history before the cloud reads my eulogy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
