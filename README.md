# More of me

Bewerbungs-Website von Andrew Märchy. Privates Repository.

**Faktenquelle:** `wissen/Andrew_Fakten.md` im Claude-Projekt «Bewrbung». Alle Texte in
`src/content/andrew.js` stammen von dort (Kürzel `[Qnn]` = Quelle). Regeln: nur belegte Fakten,
Zeiträume aus den Zeugnissen, Gruppenarbeiten als Teamleistung ohne Einzelrolle, Schweizer Rechtschreibung.

## Unabhängige Bewerbungsprofile

Jede Bewerbung hat eine eigene Konfigurationsdatei und wird in einen eigenen Ordner gebaut.
Die Profile werden beim Build getrennt erzeugt. Änderungen an einem Profil ändern keine anderen Profile.
Alle verwenden dieselben React-Bausteine, das Intro und den roten Faden als gemeinsame Basis.

| Teil | Datei | Wechselt pro Bewerbung? |
|---|---|---|
| Fakten und Grundtexte | `src/content/andrew.js` | gemeinsame Quelle |
| Bausteine | `src/sections/` | gemeinsame Komponenten |
| Standard-Design und Themes | `src/styles/` | gemeinsam, nur auf Wunsch angepasst |
| Farben, Reihenfolge, Grössen, Layouts, Sichtbarkeit | `profiles/<firma>.js` | **ja, unabhängig** |

## Neue Bewerbung anlegen

```bash
npm run neues-profil -- amag
npm run neues-profil -- merbag
npm run neues-profil -- lifesaver
```

Das erstellt jeweils eine eigene Datei in `profiles/`, registriert sie in `profiles/index.js`
und vergibt den URL-Pfad `/amag/`, `/merbag/` oder `/lifesaver/`.

Danach in der jeweiligen Profil-Datei `firma`, `theme`, `farben`, `bausteine`, `betonen`,
`bausteinOptionen`, `hero` und `overrides` anpassen.

### Lego-Bausteine konfigurieren

Nicht aufgeführte Optionen behalten das bisherige Standard-Layout.

```js
bausteine: ['profil', 'projekte', 'erfahrung', 'kontakt'],
bausteinOptionen: {
  projekte: { groesse: 'xl', layout: 'bildfokus' },
  erfahrung: { groesse: 'l', layout: 'standard' },
  profil: { groesse: 'm', layout: 'kompakt' },
  kontakt: { groesse: 's', layout: 'fokus', einklappbar: true, offen: false },
},
```

- **Grösse:** `s`, `m`, `l`, `xl`
- **Layout:** `standard`, `kompakt`, `fokus`, `bildfokus`
- **Aufklappen:** `einklappbar: true`; mit `offen: false` startet der Abschnitt geschlossen
- **Reihenfolge:** `bausteine` bestimmt Reihenfolge und Sichtbarkeit.

## Lokal testen und bauen

```bash
npm install
PROFIL=amag npm run dev
npm run build
npm run build -- amag
```

Der Gesamt-Build erzeugt für jedes Profil einen eigenen vollständigen Ordner unter `dist/`.

## GitHub Pages

Der Workflow unter `.github/workflows/deploy-pages.yml` baut und veröffentlicht alle Profile
bei jedem Push auf `main`. Bei GitHub Pages als Projektseite liegen sie unter
`https://<account>.github.io/more-of-me/<profil>/`.

In den Repository-Einstellungen muss unter **Settings → Pages → Build and deployment**
die Quelle **GitHub Actions** ausgewählt sein. Erst danach läuft die Veröffentlichung automatisch.

Die bisherige Netlify-Veröffentlichung bleibt unangetastet, bis GitHub Pages geprüft wurde.
Alle Bewerbungsseiten tragen `noindex`.
