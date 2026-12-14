// Built by Codex for the Make.fun Friday force-push comedy bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I force-pushed main on Friday to reduce history, so the recovery plan is finding the last engineer who still has it open.";

mkdirSync(output, { recursive: true });
writeFileSync(join(output, "entry.txt"), line, "utf8");
