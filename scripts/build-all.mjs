// Baut jedes Firmenprofil unabhängig in dist/<ordner>/.
import { build } from 'vite';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import profile from '../profiles/index.js';

const nur = process.argv[2];
if (!nur) await rm('dist', { recursive: true, force: true });
const ids = nur ? [nur] : Object.keys(profile);
const ordner = new Set();

for (const id of ids) {
  const p = profile[id];
  if (!p) throw new Error(`Unbekanntes Profil «${id}»`);
  if (!/^[\p{L}0-9][\p{L}0-9_-]{1,79}$/u.test(p.ordner)) {
    throw new Error(`Profil «${id}»: ordner muss ein URL-tauglicher Name sein (z. B. amag oder merbag)`);
  }
  if (ordner.has(p.ordner)) throw new Error(`Ordnername «${p.ordner}» doppelt vergeben`);
  ordner.add(p.ordner);

  // Jede Vite-Instanz erhält ihre eigene Profil-ID und baut eine vollständige, eigenständige App.
  process.env.PROFIL = id;
  console.log(`\n▸ Profil «${id}» → dist/${p.ordner}/`);
  await build({
    configFile: 'vite.config.js',
    build: { outDir: `dist/${p.ordner}`, emptyOutDir: true },
    logLevel: 'warn',
  });
}

await mkdir('dist', { recursive: true });
const leer = '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>404</title>';
await writeFile('dist/404.html', leer);
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow:\n');
// Aliase: andere Schreibweisen leiten auf den echten Ordner weiter (erster Eintrag gewinnt)
const vergeben = new Set();
for (const id of ids) {
  const p = profile[id];
  for (const alias of p.aliase || []) {
    if (alias === p.ordner || ordner.has(alias) || vergeben.has(alias)) continue;
    vergeben.add(alias);
    const ziel = `../${encodeURIComponent(p.ordner)}/`;
    await mkdir(`dist/${alias}`, { recursive: true });
    await writeFile(
      `dist/${alias}/index.html`,
      `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Andrew Märchy</title>` +
        `<meta http-equiv="refresh" content="0; url=${ziel}"><script>location.replace(${JSON.stringify(ziel)}+location.hash)</script>` +
        `<a href="${ziel}">Weiter zur Website</a>`,
    );
  }
}

// Kurzer Link für die Bewerbung: Auf Netlify zeigt die Wurzel die allgemeine Version direkt, damit in der Adresse
// nur der Name steht. Auf GitHub Pages leitet sie auf deren Ordner weiter.
// Firmenprofile bleiben nur über ihren eigenen Ordner erreichbar.
if (!nur && profile.allgemein && process.env.NETLIFY) {
  await cp(`dist/${profile.allgemein.ordner}`, 'dist', { recursive: true });
} else if (!nur && profile.allgemein) {
  const ziel = `./${encodeURIComponent(profile.allgemein.ordner)}/`;
  await writeFile(
    'dist/index.html',
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Andrew Märchy</title>` +
      `<meta http-equiv="refresh" content="0; url=${ziel}"><script>location.replace(${JSON.stringify(ziel)})</script>` +
      `<a href="${ziel}">Weiter zur Website</a>`,
  );
}
console.log('\nFertig: alle Profile wurden getrennt gebaut. Kein Profil überschreibt ein anderes.');
