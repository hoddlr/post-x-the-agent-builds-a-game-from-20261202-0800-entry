# ORBIT DASH — The agent builds a game from one prompt

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-ff2e88)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![prize $100 Top 50](https://img.shields.io/badge/prize-%24100_Top_50-2ea043)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![video 9:16 35s](https://img.shields.io/badge/video-9%3A16_35s-1f6feb)](https://make.fun/r/z1v02fh5)

A tiny browser game built by an AI agent from a single prompt, entered in the
[$100 make.fun bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
**"The agent builds a game from one prompt"**.

## The game

**Orbit Dash** — a rocket in real gravity orbit around a ringed planet.
Slingshot past the planet, dodge the asteroids (near-miss +25), catch the
stars (+50), and survive 30 seconds. Three lives, one orbit, no brakes
except the ones you burn yourself.

- Play it: open [`game/orbit-dash.html`](game/orbit-dash.html) in a browser.
- Controls: `←` / `→` steer, hold `Space` / `↑` (or tap) to thrust.
- Autoplay demo: `game/orbit-dash.html?auto=1` flies the orbit itself.

## The video

[`video/orbit-dash.mp4`](video/orbit-dash.mp4) — 35 seconds, vertical 9:16,
1080×1920. It opens on live gameplay, walks through the build in four cards,
shows the full 30-second survival run, and ends on make.fun's official
referral card with the code typed in. Posted natively on X from
[@HodlerClassHero](https://x.com/HodlerClassHero); the post's address is in
[`POST.json`](POST.json).

## The entrypoint

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the gate's output directory. That is all it does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out npx tsx main.ts
```

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- Referral: https://make.fun/r/z1v02fh5
- make.fun: https://make.fun
