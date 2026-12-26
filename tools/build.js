// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Copies the game into dist/, ready to be served from any folder. Nothing is compiled or bundled.
//
// The one thing it adds is a preload for each module. A browser finds out about an import only after
// it has fetched the file that asks for it, and this game's imports are five files deep.

import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const MARKER = '<!-- tools/build.js adds a preload for every module here. -->';

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const name of ['index.html', 'style.css', 'src', 'content', 'fonts', 'hd']) {
  cpSync(join(root, name), join(dist, name), { recursive: true });
}

const modules = ['src', 'content']
  .flatMap((folder) =>
    readdirSync(join(dist, folder), { recursive: true }).map((file) => `${folder}/${file}`),
  )
  .filter((file) => file.endsWith('.js'))
  .sort();
const isRemaster = (file) => file.includes('remaster');

/** Each page only asks for what it uses. `up` is the way from its folder to dist/. */
function addPreloads(name, up, files) {
  const page = readFileSync(join(dist, name), 'utf8');
  if (!page.includes(MARKER)) throw new Error(`${name} has lost its marker: ${MARKER}`);
  const links = files.map((file) => `<link rel="modulepreload" href="${up}${file}">`);
  writeFileSync(join(dist, name), page.replace(MARKER, links.join('\n')));
}

addPreloads(
  'index.html',
  '',
  modules.filter((file) => !isRemaster(file)),
);
addPreloads(
  'hd/index.html',
  '../',
  modules.filter((file) => file !== 'src/page/main.js'),
);

console.log(`dist/ is ready: ${modules.length} modules`);
