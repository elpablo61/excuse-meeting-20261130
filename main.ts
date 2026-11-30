import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse for skipping a meeting.
// Micro-anecdote, deadpan: a named landlord, a specific hour, one absurd
// little ritual the new key demands. No explanation, no punchline setup.
const entry =
  "Skipping the 10am — my landlord Pak Dedi changed the locks at 7:15, and the new key only works if you lift the door and apologise to it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
