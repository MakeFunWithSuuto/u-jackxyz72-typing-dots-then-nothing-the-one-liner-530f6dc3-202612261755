import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ONE_LINER =
  "My dad typed for two minutes after I said I missed him, then stopped, so I'm getting an article about tire pressure at 6 a.m.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ONE_LINER, "utf8");
}

main();
