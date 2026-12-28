// Geometrie der Karte: Lage der Kacheln (in Prozent des Bildschirms) und der Faden, der sie verbindet.
// Breit: Reihe 1 läuft nach rechts, Reihe 2 zurück nach links. Hoch (Handy): Schlangenlinie über zwei Spalten.
// Je Kachel: Mitte x, Mitte y, Breite, Höhe. Erfahrung und Projekte sind grösser, weil sie für eine Bewerbung
// am meisten zählen. Die letzte Lage ist die Endstation, eine flache, breite Kachel ganz unten.
const BREIT = [
  [10.5, 32.5, 17, 27], [35.2, 34, 23, 30], [64.4, 33, 26, 32], [90, 32.5, 16, 24],
  [88, 64.5, 20, 26], [64.4, 65.5, 18, 23], [38.2, 67, 25, 29], [11.5, 64.5, 19, 25],
  [47, 90.6, 57, 14.6],
];
const HOCH = [
  [24.5, 22.8, 42.5, 16.4], [75.5, 25.6, 42.5, 18.6], [75.5, 46.2, 42.5, 18.6], [24.5, 41.2, 42.5, 16.4],
  [24.5, 59.6, 42.5, 16.4], [75.5, 64.2, 42.5, 13.8], [75.5, 80.6, 42.5, 15.4], [24.5, 78, 42.5, 16.4],
  [56, 94, 82, 10.2],
];

// Wo der Faden zwischen den Kacheln liegt, von Hand gesetzt: mal hängt er durch, mal ist er fast gespannt,
// mal zieht er leicht schräg. Bewusst unregelmässig, wie ein echter Faden. Erste Zeile: Weg vom oberen Rand
// zur ersten Kachel, letzte Zeile: Weg zum Knäuel an der Endstation.
const WEGE_BREIT = [
  [[50, 0], [48.6, 6], [40, 11.2], [28, 10.4], [17, 14.5]],
  [[21.4, 42]],
  [[49, 30.5]],
  [[79.8, 39.5]],
  [[91.4, 48]],
  [[75.6, 60.5]],
  [[53, 74]],
  [[23.4, 68.5]],
  [[9.4, 81], [10.6, 89.4], [17.6, 91.6]],
];
const WEGE_HOCH = [
  [[50, 0], [49.4, 3.4], [40, 7], [28, 9.6]],
  [[50, 26.4]],
  [[79, 35.8]],
  [[50, 41.6]],
  [[18.5, 50.4]],
  [[50, 63.4]],
  [[71, 72]],
  [[50, 77.4]],
  [[17, 87.4], [6.6, 90.6], [8.6, 94.4]],
];

export const lagen = hoch => (hoch ? HOCH : BREIT);

const NS = 'http://www.w3.org/2000/svg';
const laenge = d => {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', d);
  return p.getTotalLength();
};

// Ein durchgehender, weicher Faden durch alle Wegpunkte und Kachelmitten.
// `halte[i]` ist die Fadenlänge bis zur Kachel i.
export function fadenBauen(w, h, anzahl, hoch) {
  const mass = ([x, y]) => [(x / 100) * w, (y / 100) * h];
  const wege = hoch ? WEGE_HOCH : WEGE_BREIT;
  const punkte = lagen(hoch).slice(0, anzahl).map(mass);
  // An der Endstation hört der Faden vor der Kachel auf: Dort liegt das Knäuel
  const endstation = wege.length - 1;
  const alle = punkte.flatMap((p, i) => [...wege[i].map(mass), ...(i === endstation ? [] : [p])]);

  // Richtung in jedem Punkt: parallel zur Verbindung seiner Nachbarn, so entsteht nirgends ein Knick
  const richtung = i => {
    const a = alle[Math.max(0, i - 1)], b = alle[Math.min(alle.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  let d = `M${alle[0].join(' ')}`;
  const halte = [];
  for (let i = 1; i < alle.length; i++) {
    const a = alle[i - 1], b = alle[i];
    const zug = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.36;
    const [ax, ay] = i === 1 ? [0, 1] : richtung(i - 1); // oben senkrecht, dort schliesst der Strang vom Knäuel an
    const [bx, by] = richtung(i);
    d += ` C${a[0] + ax * zug} ${a[1] + ay * zug} ${b[0] - bx * zug} ${b[1] - by * zug} ${b[0]} ${b[1]}`;
    if (punkte.includes(b)) halte.push(laenge(d));
  }
  if (anzahl > endstation) halte.push(laenge(d));
  return { d, halte, punkte };
}

export const klemmen = t => Math.min(1, Math.max(0, t));
export const mischen = (a, b, t) => a + (b - a) * t;
export const weich = t => { const k = klemmen(t); return k * k * (3 - 2 * k); };
