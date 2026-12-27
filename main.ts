import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ONE_LINER =
  "My roommate typed for a minute and stopped, so the lasagna pan soaking since Thursday just won another appeal.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ONE_LINER, "utf8");
}

main();
