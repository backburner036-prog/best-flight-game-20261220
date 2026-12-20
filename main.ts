// GARUDA GATES: thread the 12 wayang rings — hand-in program
// (Node 22, standard library only, deterministic: same input, same bytes).
//
// The game is game/index.html, one static file with no network and no
// dependencies: a chase-view batik Garuda threads 12 golden wayang
// gates over volcanoes and rice terraces against the monsoon wind
// (catch 8), managing throttle and fuel, then lands slow and centred
// with CENTRE + SLOW + LOW lights green. Controls: mouse centred =
// straight, Arrow keys / A / D steer, W/S throttle, Shift boost,
// Space brake, M mute, P pause, Enter/click/tap to take off.
// Synthesised gamelan-style chimes and an engine drone, no audio files.
//
// This program copies game/ and screenshots/ from beside this file
// into the output directory (/output in the grader,
// MAKEFUN_OUTPUT_DIR elsewhere) and writes dossier.json with
// buildDossier from the vendored make.fun library. The output
// directory itself is never removed; its contents are emptied first
// and file modes normalised, so repeat runs are byte-for-byte equal.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Scorer caps for this bounty: dossier text, 4 screenshots of at most
// 256 KiB, and the game tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function emptyDirectory(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function normaliseModes(dir: string): void {
  chmodSync(dir, 0o755);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) normaliseModes(path);
    else if (statSync(path).isFile()) chmodSync(path, 0o644);
  }
}

emptyDirectory(out);
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
normaliseModes(out);
