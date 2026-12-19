# More of me

Bewerbungs-Website von Andrew Märchy. Privates Repository.

**Faktenquelle:** `wissen/Andrew_Fakten.md` im Claude-Projekt «Bewrbung». Alle Texte in
`src/content/andrew.js` stammen von dort (Kürzel `[Qnn]` = Quelle). Regeln: nur belegte Fakten,
Zeiträume aus den Zeugnissen, Gruppenarbeiten als Teamleistung ohne Einzelrolle, Schweizer Rechtschreibung.

## Aufbau

| Teil | Datei | Wechselt pro Firma? |
|---|---|---|
| Inhalte (Fakten, Texte) | `src/content/andrew.js` | nein, nur über `overrides` im Profil |
| Bausteine (Hero, Profil, Erfahrung, Projekte, Stimmen, Ausbildung, Skills, Mehr, Kontakt) | `src/sections/` | nein |
| Themes «Quiet Editorial» und «Bold Dark» | `src/styles/themes.css` | Auswahl ja |
| Firmenprofil: Theme, Farben, Reihenfolge, Betonung, Foto, Textvarianten | `profiles/<firma>.js` | **ja** |
| React-Bits-Komponenten | `src/reactbits/` (MIT + Commons Clause, Hinweis bleibt im Code) | nein |

## Neue Firma

```bash
npm run neues-profil -- mercedes   # legt profiles/mercedes.js mit zufälligem Ordnernamen an
```

Dann in `profiles/mercedes.js` anpassen: `firma`, `theme`, `farben` (Werte von der Brand-Seite der Firma),
`bausteine` (Reihenfolge), `betonen`, `hero.foto`, `overrides` (z. B. anderes Fussband-Wortspiel, andere Projektauswahl).

## Befehle

```bash
npm install
PROFIL=allgemein npm run dev      # Vorschau eines Profils
npm run build                     # baut alle Profile nach dist/<ordner>/
npm run build -- allgemein        # nur ein Profil
```

## Hosting (Netlify)

`netlify.toml` ist vorbereitet: Build `npm run build`, Ordner `dist`. Jede Firma liegt unter
`/<zufälliger-ordner>/`. Die Wurzel zeigt eine leere 404-Seite, es gibt keine Übersicht.
Alle Seiten tragen `noindex` (Meta-Tag und `X-Robots-Tag`-Header).

| Profil | Ordner |
|---|---|
| allgemein (Quiet Editorial) | `/9kf8hqn8vrs9/` |
| allgemein-bold (Bold Dark, Test) | `/b48rzhhwc342/` |

## Fotos und Videos

In `public/media/` ablegen und im Profil eintragen (`hero.foto: 'media/andrew-hero.jpg'`,
für Bold Dark `hero.video: 'media/andrew.mp4'`). Ohne Foto erscheint ein ruhiger Platzhalter.

## Offen

- Kontaktdaten: `[E-Mail]` und `[Telefon]` in `src/content/andrew.js` ersetzen (erscheinen bis dahin gelb markiert).
- Hero-Foto (symmetrisch, ruhiger Hintergrund) und Video für Bold Dark.
- Visionboard: zurückgestellt.
