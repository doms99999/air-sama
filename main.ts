// Apakah semua air sama? — one-line entry for make.fun
// Revision: the live line leaned on the water cycle and scored near the
// bottom of round 2. This line trades the textbook cycle for a scarcity
// joke an Indonesian comedy judge can land in one read: a dispenser at
// month-end and a tear are both down to their last drop — one waits for
// a refill gallon, the other waits for payday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const answer =
  "Tidak: air dispenser tanggal tua dan air mata sama-sama tinggal tetes terakhir — satu menunggu galon, satu menunggu gajian.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), answer + "\n", "utf8");
