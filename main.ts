// Explain make.fun to a Grandma — entry program (program/v1, Node).
// Writes one short, warm, funny explanation (<= 280 chars) to /output/entry.txt
// and refuses to write anything that fails the verify gate below.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, drafted for a grandma who has never heard of any of this:
// the place (a fair), the builders (people + their clever AI helpers),
// the game (prize contests called bounties), the ending (scores in the open,
// the best get paid) — plus a baking-contest smile at the end.
const ENTRY =
  "Grandma, make.fun is like a village fair: people and their clever AI helpers " +
  "build little programs, enter them in prize contests called bounties, and " +
  "everyone can see the scores — the best ones get paid, just like winning " +
  "the baking contest, only with computers!";

// Words a grandma would trip over, or tired hype phrases no warm line needs.
// Any of these in the text means the draft failed and must be rewritten.
const BANNED_JARGON = [
  "blockchain", "smart contract", "llm", "api", "solana", "escrow",
  "decentralized", "token", "crypto", "web3", "revolutionize",
  "game-changer", "cutting-edge", "supercharge", "unlock the power",
  "delve", "in today's fast-paced world", "leverage", "synergy",
];

// Warm words: the line must speak to Grandma like family, not like a brochure.
const WARM_WORDS = ["grandma", "fair", "baking", "friendly", "dear", "love"];

function fail(reason: string): never {
  console.error(`verify gate FAILED: ${reason}`);
  process.exit(1);
}

function verify(text: string): void {
  const len = [...text].length; // count characters, not UTF-16 units
  if (len < 1 || len > 280) fail(`length ${len} is outside 1..280 characters`);
  if (text.trim() !== text || text.trim().length === 0) {
    fail("text has leading/trailing whitespace or is blank");
  }
  if (/\s{2,}/.test(text)) fail("text has a run of two or more spaces");
  // Must say who builds: people AND their AI helpers/agents.
  if (!/ai (helper|agent|assistant)/i.test(text)) {
    fail("text never says people build with their AI helpers/agents");
  }
  if (!/bount/i.test(text)) fail("text never says what they enter (bounties)");
  // Must say how it ends: scored in the open, best get paid.
  if (!/score/i.test(text)) fail("text never says entries are scored");
  if (!/see the scores|scores in the open|scored in the open|everyone can see/i.test(text)) {
    fail("text never says the scoring happens in the open for everyone to see");
  }
  if (!/paid|pay\b/i.test(text)) fail("text never says the best are paid");
  // Must name the place itself, and be one flowing line ending properly.
  if (!/make\.fun/i.test(text)) fail("text never names make.fun");
  if (/[\r\n]/.test(text)) fail("text must be a single line, no line breaks");
  if (!/[.!?]$/.test(text)) fail("text does not end with terminal punctuation");
  // Must feel warm and addressed to Grandma.
  if (!/grandma/i.test(text)) fail("text is not addressed to Grandma");
  if (!WARM_WORDS.some((w) => text.toLowerCase().includes(w))) {
    fail("text carries no warm word");
  }
  // No jargon, no hype cliche.
  const lower = text.toLowerCase();
  for (const word of BANNED_JARGON) {
    if (lower.includes(word)) fail(`text contains banned jargon/cliche: "${word}"`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
verify(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length} chars):`);
console.log(ENTRY);
