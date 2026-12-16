// Double Take — the hand-in program.
//
// This file is the entry point the grader runs (Node 22, standard library only). The game itself
// is the static `game/` folder next to this file: plain HTML, CSS and ES modules that a desktop
// browser loads with no network request and no build step. Nothing here plays the game.
//
// The program's whole job is to hand the entry in:
//   1. copy `game/` and `screenshots/` into the output folder (outside the grader MAKEFUN_OUTPUT_DIR
//      stands in for /output);
//   2. write `dossier.json` there, built by the kit's own `buildDossier` from those very files, so
//      the summary the judge reads describes the game byte for byte;
//   3. refuse loudly (exit 1, message on stderr) if the kit's builder says the entry does not fit
//      its own caps, because an entry the sealed scorer would reject is worth nothing.
//
// Usage:
//   node main.ts                          # hands in to /output
//   MAKEFUN_OUTPUT_DIR=out node main.ts   # hands in to ./out instead

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The sealed scorer's caps, read from the kit's reference/gate.json. Only `text_max_bytes` shapes
// the dossier text; the rest are here so this program refuses the same entries the scorer refuses,
// long before the submission is sent.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Double Take handed in: game/, screenshots/ and dossier.json written to ${outputDir}`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`dossier refused: ${error.message}`);
  process.exitCode = 1;
}