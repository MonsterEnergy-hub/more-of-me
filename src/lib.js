import andrew from './content/andrew.js';
import profil from '@profil';

const istObjekt = v => v && typeof v === 'object' && !Array.isArray(v);

// Objekte werden zusammengeführt, Listen und Texte ersetzt
export function zusammenfuehren(basis, neu) {
  if (!istObjekt(neu)) return neu === undefined ? basis : neu;
  const out = { ...basis };
  for (const [k, v] of Object.entries(neu)) out[k] = istObjekt(v) && istObjekt(basis?.[k]) ? zusammenfuehren(basis[k], v) : v;
  return out;
}

const basis = profil.firma ? zusammenfuehren(andrew, { hero: { fuer: `für ${profil.firma}` } }) : andrew;
export const inhalt = zusammenfuehren(basis, profil.overrides || {});
export { profil };

// Platzhalter wie [E-Mail] erkennen (werden gelb markiert und nicht verlinkt)
export const istPlatzhalter = t => typeof t === 'string' && /^\[.*\]$/.test(t.trim());
