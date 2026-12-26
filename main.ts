import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ONE_LINER =
  "My ex's typing dots vanished after 40 seconds, and I'm still on one foot—I really paused putting on jeans for a draft.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ONE_LINER, "utf8");
}

main();
