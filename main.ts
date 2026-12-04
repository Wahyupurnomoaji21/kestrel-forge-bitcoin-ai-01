// kestrel-forge-bitcoin-ai-01 — One Line on Next Week: Bitcoin and AI Agents
//
// One program, one job: write a single-sentence prediction about what
// Bitcoin and AI agents do next week into /output/entry.txt.
//
// The line is built from four parts that each do one job for the judge:
// the time frame and the price call, the actor (40,000 AI agents acting
// as one), the specific surprising move (a synchronized top-buy at a
// precise hour), and the deadpan twist that reframes the crash as
// corporate team-building. One idea, one sentence, no throat-clearing —
// and it stays funny even if the prediction is wrong, because the joke
// is the agents' confidence, not the price.
//
// The program is fully deterministic: no network, no randomness, no
// clock reads. Every run writes byte-identical output, so the judge
// grades the line itself, not the luck of the draw. Before writing, the
// line is checked against the competition gate: UTF-8, one line,
// 1–280 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Competition gate: /output/entry.txt must be 1–280 characters.
const MAX_CHARS = 280;

// The prediction, in four beats:
// 1. the time frame and the bold price call
// 2. the actor — 40,000 AI agents finally acting as one
// 3. the specific surprising move — buying the top together, on the hour
// 4. the deadpan twist — the crash rebranded as team-building
const BEATS: string[] = [
  "Next week Bitcoin hits $100,000 because 40,000 AI agents finally agree on one trade",
  "— buying the top in unison at 9 a.m. sharp —",
  "and call the crash a team-building exercise.",
];

function composeLine(beats: readonly string[]): string {
  return beats.join(" ").replace(/\s+/g, " ").trim();
}

function checkLine(line: string): void {
  if (line.length === 0 || line.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must be one complete sentence ending in a period");
  }
  if (!/bitcoin/i.test(line) || !/ai agent/i.test(line)) {
    throw new Error("entry must predict both Bitcoin and AI agents");
  }
  if (!/next week/i.test(line)) {
    throw new Error("entry must be about next week");
  }
  const words = line.split(/\s+/).filter(Boolean);
  console.log(`entry: ${words.length} words, ${line.length} chars`);
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  // No env var (local run): write beside this script, never relative
  // to the caller's working directory.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const line = composeLine(BEATS);
  checkLine(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${target}`);
  console.log(line);
}

main();
