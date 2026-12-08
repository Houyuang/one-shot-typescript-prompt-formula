// One-Shot TypeScript Prompt Formula — make.fun entry generator.
// Node standard library only. No network calls. No Deno globals.
// Writes the entry bytes to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the exact same bytes to stdout.
// Deterministic: every run produces identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string = [
  "Build <APP>: <FEATURE>. Ship it in one shot.",
  "",
  "RULES \u2014 non-negotiable:",
  "- TypeScript strict. No `any`, no `as` casts, no `@ts-ignore`. If a type is unclear, model it with a union \u2014 never escape it.",
  "- Handle every failure path: validate inputs, return typed errors, never throw uncaught or swallow errors silently.",
  "- Tests first for <FEATURE>: one test per behaviour, including the error cases. No test, no code.",
  "- Pass `npm run build` and `npm run lint` with zero errors and zero warnings before you stop.",
  "",
  "VERIFY before you call it shipped:",
  "1. Run build, lint and tests; paste the full passing output.",
  "2. Run <APP> end to end once and show the result.",
  "3. List every file you changed and why.",
  "If any step fails, fix it and re-run the whole loop. Never report success until all three proofs pass.",
  "",
  "Reuse: swap <APP> and <FEATURE> per project; for a spike, drop only the tests line and keep the rest.",
].join("\n");

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
process.stdout.write(ENTRY);
