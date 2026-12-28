// Firmenprofil: allgemeine Version ohne bestimmte Firma.
// Vorlage für jede neue Firma: `npm run neues-profil -- <firma>` kopiert diese Datei
// und vergibt einen zufälligen Ordnernamen.

export default {
  // Ordnername auf Netlify. Zufällig, damit die Seite nicht erraten werden kann.
  ordner: 'More_Of_Me_Andrew_Märchy',
  // Weitere Schreibweisen, die auf diesen Ordner weiterleiten (GitHub Pages unterscheidet Gross und Klein)
  aliase: ['More_of_Me_Andrew_Märchy'],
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

  // Aufbau der Seite: 'karte' (Reise am roten Faden: beim Scrollen herauszoomen, per Klick hinein) oder 'scroll' (eine lange Seite mit rotem Faden)
  ansicht: 'karte',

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
  overrides: {
    kontakt: {
      schluss: {
        hoehepunkte: [
          ['Analytisch', ''],
          ['Ambitioniert', ''],
          ['Offen', ''],
        ],
      },
    },
    profil: {
      text: [
        'Ich studiere Business Psychology an der Hochschule Luzern, mit Major Markt- und Konsumentenpsychologie. Abschluss im Juli 2027.',
        'Was mich dabei interessiert, ist nicht die Theorie allein, sondern was sie mit Menschen und Marken macht: an einem Event mit 100 Gästen, am Empfang eines Autohauses oder in einer Kampagne für Swisstransplant.',
      ],
      ikigai: [
        { feld: 'Was mich begeistert', kurz: 'Begeisterung', text: 'Sport, Events, Musik, Lifestyle, Luxus und Automotive. Vor allem Marken und die Menschen, die sie erleben.' },
        { feld: 'Was ich gut kann', kurz: 'Können', text: 'Organisieren, kommunizieren, führen, vernetzen und präsentieren. Laut Zeugnissen «sehr gut strukturiert» und auch in stressigen Situationen mit Überblick.' },
        { feld: 'Was die Welt braucht', kurz: 'Was die Welt braucht', text: 'Authentische Markenerlebnisse, starke Partnerschaften, emotionale Kundenbeziehungen und gute Führung.' },
        { feld: 'Wo ich Wert schaffe', kurz: 'Wert', text: 'Markenstrategie, Brand Experience, Marketing, Business Development und Projektleitung. Erprobt an Events mit bis zu 100 Gästen, im Pitch für Swisstransplant und in der Markenstudie mit Merbag.' },
      ],
    },
  },
};
