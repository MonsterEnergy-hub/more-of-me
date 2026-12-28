// Geometrie der Karte: Lage der Kacheln (in Prozent des Bildschirms) und der Faden, der sie verbindet.
// Breit: Reihe 1 läuft nach rechts, Reihe 2 zurück nach links. Hoch (Handy): Schlangenlinie über zwei Spalten.
const BREIT = [[13, 34], [37.5, 37], [62.5, 33], [87, 37], [87, 73], [62.5, 76.5], [37.5, 73], [13, 75.5]];
const HOCH = [[26.5, 24], [73.5, 27], [73.5, 47], [26.5, 44], [26.5, 65], [73.5, 68], [73.5, 88], [26.5, 85]];

export const lagen = hoch => (hoch ? HOCH : BREIT);

const NS = 'http://www.w3.org/2000/svg';
const laenge = d => {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', d);
  return p.getTotalLength();
};

// Weicher Faden von oben Mitte durch alle Kachelmitten. `halte[i]` ist die Fadenlänge bis zur Kachel i.
export function fadenBauen(w, h, anzahl, hoch) {
  const pt = lagen(hoch).slice(0, anzahl).map(([x, y]) => [(x / 100) * w, (y / 100) * h]);
  const [x1, y1] = pt[0];
  const start = [w / 2, 0];
  let d = `M${start[0]} ${start[1]} C${w / 2} ${h * 0.16} ${x1 + (w / 2 - x1) * 0.45} ${y1 * 0.35} ${x1} ${y1}`;
  const halte = [laenge(d)];
  const alle = [start, ...pt];
  for (let i = 1; i < alle.length - 1; i++) {
    const [p0, p1, p2, p3] = [alle[i - 1], alle[i], alle[i + 1], alle[i + 2] || alle[i + 1]];
    const k = 0.22;
    d += ` C${p1[0] + (p2[0] - p0[0]) * k} ${p1[1] + (p2[1] - p0[1]) * k} ${p2[0] - (p3[0] - p1[0]) * k} ${p2[1] - (p3[1] - p1[1]) * k} ${p2[0]} ${p2[1]}`;
    halte.push(laenge(d));
  }
  // Auslauf: Das Knäuel bleibt sichtbar neben der letzten Kachel liegen
  const [xn, yn] = pt[pt.length - 1];
  const [xe, ye] = [xn + w * (hoch ? 0.13 : 0.08), h * (hoch ? 0.975 : 0.955)];
  d += ` C${xn - w * 0.04} ${yn + (ye - yn) * 0.6} ${xn - w * 0.02} ${ye + h * 0.01} ${xe} ${ye}`;
  return { d, halte, punkte: pt };
}

export const klemmen = t => Math.min(1, Math.max(0, t));
export const mischen = (a, b, t) => a + (b - a) * t;
export const weich = t => { const k = klemmen(t); return k * k * (3 - 2 * k); };
