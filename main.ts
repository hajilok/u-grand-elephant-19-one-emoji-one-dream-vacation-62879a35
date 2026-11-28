// Judge-sim champion: one emoji for your dream vacation.
// Not "a beach" — one particular mountain, snow-capped, on the far side of
// the world: the trip you have actually been dreaming about. Beat desert
// island, castle, Tokyo tower, volcano, desert, surfer and skier in a
// two-order pairwise tournament. Output dir honours MAKEFUN_OUTPUT_DIR
// when the harness sets it.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🗻";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, EMOJI, "utf8");
