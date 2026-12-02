// Apakah semua air sama? — one-line entry for make.fun
// The answer: yes — the same water cycles through sea, rain, and someone
// else's iced tea; we only ever borrow it. The program writes that line
// to entry.txt in the harness output directory.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Sama: semua air pernah jadi laut, jadi hujan, jadi es teh orang lain — kita cuma meminjamnya sebentar.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entryLine + "\n", "utf8");
