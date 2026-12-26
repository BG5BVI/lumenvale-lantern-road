// Lumenvale — The Lantern Road (Node 22, standard library only).
// Author entry by BG5BVI for make.fun "Make the best open world game"
// (best-open-world-game-20261224-0000).
//
// The game is the static site under game/: an original open-world island
// valley crossed on foot or by sun-cart, with a map, a golden route, six
// landmark errands and a lantern festival finale. It plays offline in a
// desktop browser from its own files — no network, no external assets.
//
// This program hands the entry in: it copies game/ and screenshots/ beside
// this file into the output directory and writes dossier.json there with the
// vendored make.fun library, so the judge reads exactly what this repo ships.
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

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

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Lumenvale — The Lantern Road (open-world entry): game/, screenshots/ and dossier.json written to', out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: no dossier.json written:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
