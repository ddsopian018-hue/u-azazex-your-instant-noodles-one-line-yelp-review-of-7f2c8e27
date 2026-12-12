import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ Third packet this week, boiled at 2:07 a.m. in the unwashed mug, no egg, eaten over an essay due at nine. I'm not dinner, I'm a cry for help with seasoning. Would not return. Will.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
