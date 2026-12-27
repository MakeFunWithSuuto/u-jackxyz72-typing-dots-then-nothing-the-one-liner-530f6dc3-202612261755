import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ONE_LINER =
  "My friend typed for a full minute and stopped, which is about how long it takes to remember I once Venmoed him $2.40 for olive oil.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ONE_LINER, "utf8");
}

main();
