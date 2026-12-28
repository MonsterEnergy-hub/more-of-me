// Ein gewickeltes Wollknäuel: Lagen aus parallelen Strängen, die kreuz und quer um eine Kugel liegen.
// Der Ladebildschirm zeichnet es rollend auf eine Leinwand, der Startbildschirm als stehendes SVG.
// Beide nutzen dieselbe Wicklung, darum geht das eine ohne Sprung ins andere über.
const LAGEN = 17;
const STRAENGE = 7;
const DICKE = 0.092; // Strang im Verhältnis zum Radius

// Fester Zufall: das Knäuel sieht bei jedem Aufruf gleich aus
let samen = 11;
const zufall = () => {
  samen = (samen * 16807) % 2147483647;
  return samen / 2147483647;
};

const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const einheit = v => { const l = Math.hypot(...v); return v.map(x => x / l); };

const WICKLUNG = Array.from({ length: LAGEN }, (_, i) => {
  // Achsen gleichmässig über die Kugel verteilt (goldener Winkel), leicht verwackelt
  const z = 1 - (2 * (i + 0.5)) / LAGEN;
  const winkel = i * 2.39996 * 3 + zufall() * 0.7;
  const n = einheit([Math.cos(winkel) * Math.sqrt(1 - z * z), Math.sin(winkel) * Math.sqrt(1 - z * z), z + (zufall() - 0.5) * 0.4]);
  const u = einheit(kreuz(n, Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0]));
  const mitte = (zufall() - 0.5) * 0.7;
  return {
    n, u, v: kreuz(n, u),
    ton: i % 3,
    // Abstand jedes Strangs von der Kugelmitte: nie ganz regelmässig
    straenge: Array.from({ length: STRAENGE }, (_, k) => mitte + (k - (STRAENGE - 1) / 2) * DICKE * 0.98 + (zufall() - 0.5) * 0.02),
  };
});

// Drehung um eine Achse (Rodrigues)
const drehen = ([x, y, z], [a, b, c], cos, sin) => {
  const p = (a * x + b * y + c * z) * (1 - cos);
  return [x * cos + (b * z - c * y) * sin + a * p, y * cos + (c * x - a * z) * sin + b * p, z * cos + (a * y - b * x) * sin + c * p];
};

// Ruft `lage(ton, stuecke)` für jede Lage von innen nach aussen auf; `stuecke` sind die sichtbaren Strangstücke
function wickeln(achse, winkel, schritte, lage) {
  const cos = Math.cos(winkel), sin = Math.sin(winkel);
  for (const { n, u, v, ton, straenge } of WICKLUNG) {
    const [N, U, V] = [n, u, v].map(x => drehen(x, achse, cos, sin));
    const stuecke = [];
    for (const d of straenge) {
      const rho = Math.sqrt(1 - d * d);
      // sichtbar ist, was nach vorne zeigt: z = d·Nz + rho·(cos a·Uz + sin a·Vz) > 0
      const m = Math.hypot(U[2], V[2]) * rho;
      const c = (-d * N[2]) / (m || 1e-6);
      if (c >= 1) continue;
      const mitte = Math.atan2(V[2], U[2]);
      const halb = c <= -1 ? Math.PI : Math.acos(c);
      const punkte = [];
      for (let i = 0; i <= schritte; i++) {
        const a = mitte - halb + (2 * halb * i) / schritte;
        const ca = Math.cos(a) * rho, sa = Math.sin(a) * rho;
        punkte.push([d * N[0] + ca * U[0] + sa * V[0], d * N[1] + ca * U[1] + sa * V[1]]);
      }
      stuecke.push(punkte);
    }
    lage(ton, stuecke);
  }
}

const WOLLE = {
  toene: ['#7a2e2a', '#843630', '#702824'],
  fuge: '#421411', // Schatten zwischen den Strängen
  glanz: '#b0625a',
};
const STRICHE = ton => [[WOLLE.fuge, DICKE * 1.22, 0], [WOLLE.toene[ton], DICKE * 0.88, 0], [WOLLE.glanz, DICKE * 0.2, -DICKE * 0.17]];

// Rollend auf der Leinwand
export function knaeuelZeichnen(ctx, x, y, r, achse, winkel) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r, r);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.fillStyle = WOLLE.fuge;
  ctx.beginPath();
  ctx.arc(0, 0, 0.98, 0, Math.PI * 2);
  ctx.fill();
  wickeln(achse, winkel, 20, (ton, stuecke) => {
    for (const [farbe, breite, hoch] of STRICHE(ton)) {
      ctx.beginPath();
      for (const punkte of stuecke) punkte.forEach(([px, py], i) => (i ? ctx.lineTo(px, py + hoch) : ctx.moveTo(px, py + hoch)));
      ctx.strokeStyle = farbe;
      ctx.lineWidth = breite;
      ctx.stroke();
    }
  });
  const licht = ctx.createRadialGradient(-0.35, -0.42, 0.05, 0, 0, 1.05);
  for (const [stelle, farbe] of LICHT) licht.addColorStop(stelle, farbe);
  ctx.fillStyle = licht;
  ctx.beginPath();
  ctx.arc(0, 0, 1.03, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Licht von links oben, Schatten zum Rand
export const LICHT = [[0, 'rgba(255, 214, 200, 0.26)'], [0.45, 'rgba(255, 214, 200, 0)'], [0.7, 'rgba(40, 8, 6, 0.08)'], [1, 'rgba(40, 8, 6, 0.42)']];

// Stehend als SVG-Pfade: [Farbe, Strichbreite, d]
export function knaeuelPfade() {
  const pfade = [];
  wickeln([0, 0, 1], 0, 20, (ton, stuecke) => {
    for (const [farbe, breite, hoch] of STRICHE(ton)) {
      pfade.push([farbe, breite, stuecke.map(p => `M${p.map(([x, y]) => `${x.toFixed(3)} ${(y + hoch).toFixed(3)}`).join('L')}`).join('')]);
    }
  });
  return pfade;
}
