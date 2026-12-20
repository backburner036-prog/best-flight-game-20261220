// GARUDA GATES: thread the 12 wayang rings — make.fun entry hand-in.
//
// The playable game is the static folder beside this file (game/index.html,
// one self-contained page: no network, no dependencies). This program
// copies game/ and screenshots/ into the output directory and asks the
// vendored make.fun library to summarise the entry as dossier.json, the
// document the judge reads.
//
// What the judge will find in the game: a chase-view flight game where a
// batik-winged Garuda threads 12 golden wayang gates over a volcano,
// terraced sawah and a pinisi-dotted sea at dusk. Catch at least 8 gates,
// manage fuel, hull, throttle and monsoon gusts, then land on the island
// runway with CENTRE, SLOW and LOW all green. Controls: mouse steering
// with a centre dead zone, Arrows/A/D to steer, W/S throttle, Shift
// boost, Space brake, M mute, P pause, Enter or click to start. Gamelan
// chimes mark every gate; the engine drone follows the throttle.
//
// Nusantara elements on screen: the Garuda's batik kawung wings and crest,
// golden wayang gates with gunungan crests and rim figures, a smoking
// volcano, terraced sawah, pinisi schooners, stupa silhouettes, and a
// synthesised gamelan scale that climbs one note per gate threaded.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer: at most 4 screenshots of 256 KiB each, a bounded
// game tree, and a text budget that keeps dossier.json deterministic and
// comfortably under the 1,572,864-byte ceiling.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`GARUDA GATES dossier written: ${Buffer.byteLength(dossier)} bytes`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
