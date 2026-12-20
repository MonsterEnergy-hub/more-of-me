// Legt ein neues Firmenprofil an: npm run neues-profil -- amag
// Jede Firma erhält ihren eigenen URL-Pfad und eine eigene Profil-Konfiguration.
import { readFile, writeFile, access } from 'node:fs/promises';

const id = (process.argv[2] || '').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
if (!/^[a-z][a-z0-9-]{1,39}$/.test(id)) {
  console.error('Bitte einen Namen mit 2–40 Zeichen angeben, z. B.: npm run neues-profil -- amag');
  process.exit(1);
}
const ziel = `profiles/${id}.js`;
try {
  await access(ziel);
  console.error(`${ziel} gibt es schon.`);
  process.exit(1);
} catch {}

let vorlage = await readFile('profiles/allgemein.js', 'utf8');
vorlage = vorlage
  .replace(/ordner: '[a-z0-9-]+'/i, `ordner: '${id}'`)
  .replace(/firma: ''/, `firma: '${id}' /* Anzeigename anpassen */`)
  .replace(/^\/\/ Firmenprofil: .*$/m, `// Firmenprofil: ${id}`);
await writeFile(ziel, vorlage);

const name = id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
let index = await readFile('profiles/index.js', 'utf8');
if (index.includes(`from './${id}.js'`)) throw new Error(`Profil ${id} ist bereits registriert.`);
index = index.replace(/(\nexport default \{)/, `\nimport ${name} from './${id}.js';$1`)
  .replace(/ \};\s*$/, `, '${id}': ${name} };\n`);
await writeFile('profiles/index.js', index);

console.log(`Neues Profil: ${ziel}\nEigener URL-Pfad: /${id}/\nPasse nun Anzeigename, Farben, Reihenfolge und Texte in ${ziel} an.`);
