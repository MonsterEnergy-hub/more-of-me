// Baut jedes Firmenprofil in einen eigenen Ordner: dist/<ordner>/
// Es gibt bewusst keine Übersichtsseite. Die Wurzel liefert eine leere 404-Seite.
import { build } from 'vite';
import { mkdir, writeFile } from 'node:fs/promises';
import profile from '../profiles/index.js';

const nur = process.argv[2]; // optional: nur ein Profil bauen
const ids = nur ? [nur] : Object.keys(profile);
const ordner = new Set();

for (const id of ids) {
  const p = profile[id];
  if (!p) throw new Error(`Unbekanntes Profil «${id}»`);
  if (!/^[a-z0-9]{8,}$/.test(p.ordner)) throw new Error(`Profil «${id}»: Ordnername muss zufällig sein (a-z, 0-9, mind. 8 Zeichen)`);
  if (ordner.has(p.ordner)) throw new Error(`Ordnername «${p.ordner}» doppelt vergeben`);
  ordner.add(p.ordner);
  process.env.PROFIL = id;
  console.log(`\n▸ ${id} → dist/${p.ordner}/`);
  await build({ build: { outDir: `dist/${p.ordner}`, emptyOutDir: true }, logLevel: 'warn' });
}

await mkdir('dist', { recursive: true });
const leer = '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>404</title>';
await writeFile('dist/404.html', leer);
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow:\n');
console.log('\nFertig. Jede Firma hat ihren Ordner, die Wurzel bleibt leer.');
