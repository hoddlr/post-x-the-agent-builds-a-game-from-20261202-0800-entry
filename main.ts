// ORBIT DASH — make.fun entry for post-x-the-agent-builds-a-game-from-20261202-0800.
// Node 22, standard library only. The whole job of this program is one copy:
// it takes POST.json from the repository root and places it where the gate
// reads it. The entry itself is the X post: a short video of an agent-built
// tiny browser game (Orbit Dash), ending on make.fun's official referral
// end card, posted natively on X from a public account. Nothing about the
// post is scored from here — the house reads the post's views and
// interactions from X, using the address POST.json names.
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`POST.json copied to ${target}`);
