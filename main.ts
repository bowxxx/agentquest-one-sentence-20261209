// One Sentence to Grow AgentQuest — entry program (Node 22, stdlib only).
// Writes one sentence to /output/entry.txt. Deterministic: same bytes every run.
// No network, no clock, no environment reads beyond the output directory.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SENTENCE =
  'Make minting an AgentQuest badge start a seven-day quest: each daily check-in visibly fills the badge toward its next tier, and a shareable passport card shows the streak, so holders return daily and friends mint to start their own.';

// Gate guard: the sealed scorer accepts 1–240 characters of UTF-8 text, and
// the brief asks for exactly one sentence, so fail loudly rather than ship
// an entry that would be listed invalid and never judged.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`sentence is ${SENTENCE.length} characters, outside 1-240`);
}
if (!SENTENCE.endsWith('.') || SENTENCE.slice(0, -1).includes('. ')) {
  throw new Error('entry must be exactly one sentence');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), SENTENCE + '\n', 'utf8');
