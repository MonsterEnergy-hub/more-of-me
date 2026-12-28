// Geometrie der Karte: Lage der Kacheln (in Prozent des Bildschirms) und der Faden, der sie verbindet.
// Breit: Reihe 1 läuft nach rechts, Reihe 2 zurück nach links. Hoch (Handy): Schlangenlinie über zwei Spalten.
// Die Lücken zwischen den Kacheln sind so gross, dass der Faden dort eine Schlaufe legen kann.
const BREIT = [[11.5, 35], [37, 38], [63, 34.5], [88.5, 33], [88.5, 76.5], [63, 73], [37, 76], [11.5, 74.5]];
const HOCH = [[24.5, 24], [75.5, 26.5], [75.5, 47], [24.5, 44.5], [24.5, 65], [75.5, 67.5], [75.5, 88], [24.5, 85.5]];

export const lagen = hoch => (hoch ? HOCH : BREIT);

const NS = 'http://www.w3.org/2000/svg';
const laenge = d => {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', d);
  return p.getTotalLength();
};

// Geschwungene Schlaufe wie in der Schreibschrift: Der Faden läuft an der Mitte m vorbei, dreht sich über den
// Scheitel zurück, kreuzt sich selbst und läuft weiter nach b. t: Laufrichtung, n: Seite der Schlaufe, r: Grösse.
function schlaufe(m, [tx, ty], [nx, ny], r, [bx, by]) {
  const p = (a, c) => `${m[0] + (tx * a + nx * c) * r} ${m[1] + (ty * a + ny * c) * r}`;
  return ` C${p(2.6, 0)} ${p(2, 2.3)} ${p(0, 2.3)} C${p(-2, 2.3)} ${p(-2.6, 0)} ${bx} ${by}`;
}

// Ein durchgehender Faden von oben Mitte durch alle Kachelmitten, mit einer Schlaufe in jeder Lücke.
// `halte[i]` ist die Fadenlänge bis zur Kachel i.
export function fadenBauen(w, h, anzahl, hoch) {
  const pt = lagen(hoch).slice(0, anzahl).map(([x, y]) => [(x / 100) * w, (y / 100) * h]);
  const [x1, y1] = pt[0];
  let d = `M${w / 2} 0`;
  if (hoch) d += ` C${w / 2} ${h * 0.09} ${w * 0.1} ${h * 0.02} ${x1} ${y1}`;
  else {
    // weiter Bogen mit grosser Schlaufe über der ersten Reihe
    d += ` C${w / 2} ${h * 0.09} ${w * 0.46} ${h * 0.14} ${w * 0.4} ${h * 0.15}`;
    d += schlaufe([w * 0.3, h * 0.165], [-1, 0], [0, -1], h * 0.052, [x1, y1]);
  }
  const halte = [laenge(d)];
  for (let i = 1; i < pt.length; i++) {
    const [ax, ay] = pt[i - 1];
    const [bx, by] = pt[i];
    const m = [(ax + bx) / 2, (ay + by) / 2];
    const quer = Math.abs(bx - ax) > Math.abs(by - ay);
    const s = i % 2 ? 1 : -1;
    if (quer) {
      const t = Math.sign(bx - ax);
      const r = hoch ? w * 0.024 : Math.min(w * 0.02, h * 0.045);
      // abwechselnd nach oben und nach unten geschlungen
      d += schlaufe([m[0], m[1] + s * r], [t, 0], [0, -s], r, [bx, by]);
    } else if (hoch) {
      const bauch = (bx < w / 2 ? -1 : 1) * w * 0.16;
      d += ` C${ax - bauch} ${ay + (by - ay) * 0.4} ${bx + bauch} ${by - (by - ay) * 0.4} ${bx} ${by}`;
    } else {
      d += schlaufe([m[0] + w * 0.012, m[1]], [0, 1], [-1, 0], h * 0.03, [bx, by]);
    }
    halte.push(laenge(d));
  }
  // Auslauf: in einer Welle unter der letzten Kachel durch, das Knäuel bleibt sichtbar liegen
  const [xn, yn] = pt[pt.length - 1];
  const [e1, e2] = hoch ? [[xn + w * 0.09, h * 0.965], [xn + w * 0.2, h * 0.975]] : [[xn + w * 0.09, h * 0.945], [xn + w * 0.19, h * 0.955]];
  d += ` C${xn - w * 0.05} ${yn + (h - yn) * 0.75} ${e1[0] - w * 0.06} ${h * 0.985} ${e1[0]} ${e1[1]}`;
  d += ` S${e2[0] - w * 0.04} ${h * 0.93} ${e2[0]} ${e2[1]}`;
  return { d, halte, punkte: pt };
}

export const klemmen = t => Math.min(1, Math.max(0, t));
export const mischen = (a, b, t) => a + (b - a) * t;
export const weich = t => { const k = klemmen(t); return k * k * (3 - 2 * k); };
