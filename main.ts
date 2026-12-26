import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ONE_LINER =
  "The typing dots bounced for 30 seconds and vanished. Still my longest conversation since my October dental cleaning.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ONE_LINER, "utf8");
}

main();
