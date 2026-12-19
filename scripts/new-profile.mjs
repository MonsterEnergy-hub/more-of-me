// Legt ein neues Firmenprofil an: npm run neues-profil -- mercedes
// Kopiert profiles/allgemein.js, vergibt einen zufälligen Ordnernamen und trägt das Profil in profiles/index.js ein.
import { readFile, writeFile, access } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';

const id = (process.argv[2] || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
if (!id) {
  console.error('Bitte einen Namen angeben, z. B.: npm run neues-profil -- mercedes');
  process.exit(1);
}
const ziel = `profiles/${id}.js`;
try {
  await access(ziel);
  console.error(`${ziel} gibt es schon.`);
  process.exit(1);
} catch {}

const alphabet = 'abcdefghijkmnpqrstuvwxyz23456789';
const ordner = [...randomBytes(12)].map(b => alphabet[b % alphabet.length]).join('');

let vorlage = await readFile('profiles/allgemein.js', 'utf8');
vorlage = vorlage
  .replace(/ordner: '[a-z0-9]+'/, `ordner: '${ordner}'`)
  .replace(/firma: ''/, `firma: '${id}' /* Anzeigename anpassen */`)
  .replace(/^\/\/ Firmenprofil: .*$/m, `// Firmenprofil: ${id}`);
await writeFile(ziel, vorlage);

const name = id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
let index = await readFile('profiles/index.js', 'utf8');
index = index.replace(/(\nexport default \{)/, `\nimport ${name} from './${id}.js';$1`).replace(/ \};\s*$/, `, '${id}': ${name} };\n`);
await writeFile('profiles/index.js', index);

console.log(`Neues Profil: ${ziel}\nOrdner auf Netlify: /${ordner}/\nJetzt Farben, Reihenfolge und Texte in ${ziel} anpassen.`);
