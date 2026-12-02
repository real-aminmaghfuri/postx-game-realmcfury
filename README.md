# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/real-aminmaghfuri/postx-game-realmcfury/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/real-aminmaghfuri/postx-game-realmcfury/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for make.fun bounty `post-x-the-agent-builds-a-game-from-20261201-0800`
by @real-mcfury.

A 38-second video about an AI coding agent building the tiny browser game
LUMEN TIDE from one prompt — the prompt, the agent working, and the finished
game running — posted natively on X from @Papi_RT13, ending with make.fun's
referral end card carrying referral code `fqw32cwy`.

## The video

The video (1920x1080, 38.5 s, H.264 + AAC) was rendered in the build session
with ffmpeg from the real LUMEN TIDE screenshots and make.fun's press-pack
end card (16:9), with the referral code typed into the card's field. It is
posted natively on X; the post's address is in `POST.json`.

- 0:00–0:05 — hook: one prompt, one AI agent, over the LUMEN TIDE title screen
- 0:05–0:12 — the prompt: build a tiny browser game about a lantern on a glowing sea
- 0:12–0:20 — the agent working: build log, 0 errors
- 0:20–0:36 — the finished game running: it plays, it glows
- 0:36–0:38 — make.fun's referral end card, code `fqw32cwy`

## How it works

`main.ts` (Node 22, standard library only) copies `POST.json` to
`/output/POST.json` (`$MAKEFUN_OUTPUT_DIR` outside the grader). The house
reads the post itself from X; nothing this program writes about the post
is scored.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POST.json
```

## Verification

- The post is live on X from @Papi_RT13:
  https://x.com/Papi_RT13/status/2127996389506617749 (native video,
  1920x1080, 38.5 s, H.264 + AAC; the post's address is in `POST.json`).
- The program's output is deterministic: running `main.ts` twice produces
  byte-identical `/output/POST.json` (verified by running it twice and
  comparing the outputs).
