// Firmenprofil: allgemeine Version ohne bestimmte Firma.
// Vorlage für jede neue Firma: `npm run neues-profil -- <firma>` kopiert diese Datei
// und vergibt einen zufälligen Ordnernamen.

export default {
  // Ordnername auf Netlify. Zufällig, damit die Seite nicht erraten werden kann.
  ordner: '9kf8hqn8vrs9',
  firma: '', // leer = allgemeine Version
  sprache: 'de',

  // Theme: 'quiet' (Quiet Editorial) oder 'bold' (Bold Dark)
  theme: 'quiet',

  // Farben der Firma. Nur diese drei Werte wechseln pro Firma.
  // Werte aus der Brand-Seite der Firma übernehmen, nicht schätzen.
  farben: {
    akzent: '#7a2e2a', // allgemein: ruhiges Bordeaux
    akzentText: '#ffffff', // Schrift auf der Akzentfarbe (Fussband, Button)
  },

  // Reihenfolge der Bausteine nach dem Hero. Weglassen = ausblenden.
  // Mögliche Bausteine: profil, erfahrung, projekte, ausbildung, stimmen, skills, mehr, kontakt
  bausteine: ['profil', 'erfahrung', 'projekte', 'stimmen', 'ausbildung', 'skills', 'mehr', 'kontakt'],

  // Gewichtung: welcher Baustein gross erscheint (mehr Platz, grössere Schrift)
  betonen: ['projekte'],

  // Optionale Feineinstellungen pro Baustein. Nicht aufgeführte Bausteine bleiben im Standard.
  // groesse: s | m | l | xl · layout: standard | kompakt | fokus | bildfokus
  // einklappbar: true zeigt einen Auf-/Zuklapp-Balken · offen: false startet geschlossen
  bausteinOptionen: {
    projekte: { groesse: 'xl', layout: 'standard' },
  },

  hero: {
    foto: 'media/andrew-hero.webp', // z. B. 'media/andrew-hero.jpg' (in public/media ablegen); leer = Platzhalter
    video: '', // nur Theme 'bold': z. B. 'media/andrew.mp4'
    fotoZeigen: true, // false für Firmen, die Bewerbungen ohne Foto verlangen (z. B. LVMH)
  },

  // Texte überschreiben: gleiche Struktur wie src/content/andrew.js, nur was sich ändert.
  overrides: {},
};
