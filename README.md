# GARUDA GATES: thread the 12 wayang rings

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounties/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/backburner036-prog/best-flight-game-20261220/rank.svg)](https://make.fun/bounties/best-flight-game-20261220-1200/leaderboard)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/backburner036-prog/best-flight-game-20261220/reward.svg)](https://make.fun/bounties/best-flight-game-20261220-1200/leaderboard)

A chase-view flight game in one static HTML file. Pilot a batik-winged
Garuda over a smoking volcano, terraced sawah and a pinisi-dotted sea at
dusk. Thread at least **8 of the 12 golden wayang gates** — each ring
wears a gunungan crest and wayang figures on its rim — while managing
fuel, hull, throttle and monsoon gusts. Then land on the island runway:
hold **CENTRE + SLOW + LOW** all green to touch down, and earn a
PERFECT / GREAT / GOOD rating.

![Threading a golden wayang gate](screenshots/01-play.png)

## How to play

- **Mouse** steers; centre flies straight (6% dead zone, no drift).
  Aim the gold ◎ boresight through the ring centre.
- **Arrows / A / D** steer, **↑ / ↓** climb and descend.
- **W / S** throttle, **Shift** boost, **Space** brake.
- **M** mute, **P** pause, **Enter** or click to start / restart.

Too fast or too high and the landing does not count. Clipping a ring or
the terrain dents the hull; an empty tank means gliding down. Gamelan
chimes climb a pelog scale with every gate threaded, and the engine
drone follows your throttle — all synthesised with WebAudio, no assets.

## Run it

Open `game/index.html` in any desktop browser — no network, no build,
no dependencies. Screenshot presets: `game/index.html?shot=title`,
`?shot=play`, `?shot=land`.

Entry hand-in (copies `game/` + `screenshots/` and writes the judge's
`dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Nusantara elements

Garuda with batik kawung wings and a golden crest, wayang gates with
gunungan crests, a volcano, terraced sawah, pinisi schooners, stupa
silhouettes, monsoon wind, and gamelan audio.
