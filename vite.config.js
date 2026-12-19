import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import profile from './profiles/index.js';

// Welches Firmenprofil gebaut wird: PROFIL=allgemein (Standard)
const id = process.env.PROFIL || 'allgemein';
const p = profile[id];
if (!p) throw new Error(`Unbekanntes Profil «${id}». Vorhanden: ${Object.keys(profile).join(', ')}`);

export default defineConfig({
  // Relative Pfade, damit jeder Firmenordner für sich funktioniert
  base: './',
  plugins: [
    react(),
    {
      name: 'profil-html',
      transformIndexHtml(html) {
        const titel = p.firma ? `Andrew Märchy · More of me · ${p.firma}` : 'Andrew Märchy · More of me';
        return html
          .replace('%TITEL%', titel)
          .replace('%LANG%', p.sprache || 'de')
          .replace('%THEME%', p.theme)
          .replace('%VARS%', `--akzent:${p.farben.akzent};--akzent-text:${p.farben.akzentText};`);
      },
    },
  ],
  resolve: {
    alias: { '@profil': fileURLToPath(new URL(`./profiles/${id}.js`, import.meta.url)) },
  },
});
