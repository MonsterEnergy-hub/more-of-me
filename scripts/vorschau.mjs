// Macht die kleinen Vorschaubilder der Karte (public/media/vorschau/<bereich>.webp) aus der gebauten Seite.
// Nach inhaltlichen Änderungen neu ausführen: npm run build, npm run preview, dann
//   node scripts/vorschau.mjs http://localhost:4173/More_Of_Me_Andrew_Märchy/
// Braucht Playwright (nicht Teil der Website): npm install --no-save playwright
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';

const { chromium } = createRequire(import.meta.url)('playwright');
const adresse = process.argv[2];
if (!adresse) throw new Error('Adresse der gebauten Seite fehlt');

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1180, height: 700 }, reducedMotion: 'reduce' });
await seite.goto(`${adresse}#profil`);
await seite.waitForSelector('.lesen');
await seite.waitForTimeout(1500);
await seite.addStyleTag({ content: '.lesen__leiste, .faden, .faden-rail { display: none !important; } .abschnitt { border: 0 !important; }' });
await mkdir('public/media/vorschau', { recursive: true });

for (const id of await seite.$$eval('.lesen section[id]', e => e.map(x => x.id))) {
  // Projekte und Mensch zeigen am besten ihre Bilder, die anderen Bereiche ihren Anfang
  const ziel = { projekte: '#projekte .projekt', mehr: '#mehr .galerie' }[id] || `#${id} .abschnitt__kopf`;
  await seite.evaluate(z => scrollTo({ top: document.querySelector(z).getBoundingClientRect().top + scrollY - 40, behavior: 'instant' }), ziel);
  await seite.waitForTimeout(700);
  const png = (await seite.screenshot()).toString('base64');
  // im Browser zu WebP verkleinern, damit kein weiteres Paket nötig ist
  const webp = await seite.evaluate(async b64 => {
    const bild = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
    const c = new OffscreenCanvas(900, Math.round((900 * bild.height) / bild.width));
    c.getContext('2d').drawImage(bild, 0, 0, c.width, c.height);
    const blob = await c.convertToBlob({ type: 'image/webp', quality: 0.8 });
    return btoa(String.fromCharCode(...new Uint8Array(await blob.arrayBuffer())));
  }, png);
  await writeFile(`public/media/vorschau/${id}.webp`, Buffer.from(webp, 'base64'));
  console.log(id);
}
await browser.close();
