// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800).
// The entry is the X post itself: a short video about an AI coding agent building
// the tiny browser game LUMEN TIDE from one prompt, posted natively on X from
// @Papi_RT13, ending with make.fun's referral end card carrying code fqw32cwy.
// This program does exactly one thing: it copies POST.json (the post's address)
// from the repository root to /output/POST.json, where the gate reads it.
// Node 22, standard library only. Deterministic, no network, no clock.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
