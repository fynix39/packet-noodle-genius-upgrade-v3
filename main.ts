import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One spoonful, whisked into the hot broth so it emulsifies instead of
// clumping, turns the salty packet broth into a glossy coating sauce.
const sentence =
  "Whisk a spoonful of peanut butter into the hot broth, then toss until every strand turns glossy with a rich, roasted satay sauce that tames the salty spice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, sentence, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
