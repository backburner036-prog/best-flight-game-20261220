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

// Entry dossier, kept beside the caps so the hand-in states what it
// ships: 12 wayang gates (catch 8), the landing lights, the controls
// a judge needs, and the Nusantara dressing (batik Garuda, golden
// wayang crowns, volcanoes, rice terraces, pinisi boats, gamelan
// chimes). The dossier.json itself stays the vendored library's bytes.
const entry = {
  title: 'GARUDA GATES: thread the 12 wayang rings',
  gates: 12,
  gatesToCatch: 8,
  legs: ['thread the 12 wayang gates', 'land CENTRE + SLOW + LOW'],
  controls:
    'mouse centred = straight; Arrow keys / A / D steer; W/S throttle; ' +
    'Shift boost; Space brake; P pause; M mute; Enter/click/tap take off',
  nusantara: [
    'batik Garuda wings and crest',
    'golden wayang-crowned gates',
    'volcanoes and rice terraces',
    'pinisi boats and stupa islands',
    'synthesised gamelan-style chimes',
  ],
  dossierMaxBytes: 1572864,
} as const;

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
  const dossier = buildDossier(out, caps);
  const dossierBytes = Buffer.byteLength(dossier, 'utf8');
  if (dossierBytes >= entry.dossierMaxBytes) {
    throw new DossierError(
      `${entry.title}: dossier.json is ${dossierBytes} bytes, ` +
        `over the ${entry.dossierMaxBytes}-byte cap`,
    );
  }
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(
    `${entry.title} — ${entry.gates} gates (catch ${entry.gatesToCatch}), ` +
      `dossier.json ${dossierBytes} bytes`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
normaliseModes(out);
