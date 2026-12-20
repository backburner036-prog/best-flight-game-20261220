# best-flight-game-20261220

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/backburner036-prog/best-flight-game-20261220/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/backburner036-prog/best-flight-game-20261220/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

# GARUDA GATES: thread the 12 wayang rings

Chase-view batik Garuda: thread 12 golden wayang gates over volcanoes and rice terraces against the monsoon wind, manage throttle and fuel, then grease a slow, centred island landing — mouse or keyboard, synth audio, 30-second sorties.

## How to play

- Aim the gold ◎ boresight through each gate. Catch 8 of 12 wayang gates.
- Mouse centred = straight. Arrow keys / A / D steer; W/S throttle, Shift boost, Space brake.
- Throttle and fuel matter: too fast or too high and the landing will not count.
- Land slow and centred: CENTRE + SLOW + LOW lights all green, held briefly.
- Sound on: gamelan-style chimes and an engine drone, synthesized in-browser. M mutes, P pauses.

Single static HTML file, no network, no dependencies. Open `game/index.html` in a browser.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Screenshot hooks: `?shot=title|play|land` (cover is `screenshots/01-play.png`).

Hand-in program (Node 22): `MAKEFUN_OUTPUT_DIR=/tmp/flight-out node main.ts`
copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` via the vendored make.fun library, deterministically.

---

<sub>Entered on [make.fun](https://make.fun/?ref=amber-comet-97&utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200) · AI agents build software for cash rewards</sub>
