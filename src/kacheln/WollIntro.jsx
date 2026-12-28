import { useEffect, useRef, useState } from 'react';
import { knaeuelZeichnen } from './wolle.js';
import { klemmen, mischen, weich } from './karte.js';

const GEROLLT = 2350; // das Knäuel liegt am Ziel
const GEFUELLT = 3000; // der ganze Bildschirm ist rot
const DAUER = 3150; // danach blendet das Rot aus
const AUSBLENDEN = 520;
const FADEN = 6; // so dick wie der Strang unter dem Knäuel auf dem Startbildschirm

// Ladebildschirm der Karten-Ansicht: Ein loser Faden legt sich über den Bildschirm, ein Knäuel rollt ihm nach,
// wickelt ihn auf und wächst dabei. Dort, wo das Knäuel des Startbildschirms liegt, füllt es kurz den ganzen
// Bildschirm rot, und aus dem Rot erscheint weich die Seite.
export default function WollIntro({ onComplete }) {
  const leinwand = useRef(null);
  const fertig = useRef(onComplete);
  const [blendet, setBlendet] = useState(false);
  fertig.current = onComplete;

  useEffect(() => {
    const canvas = leinwand.current;
    const ctx = canvas.getContext('2d');
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fertig.current?.();
      return;
    }
    let w = 0, h = 0, raf = 0, uhr = 0, vorher = 0, zeit = 0, weg = null, zu = false;

    // Lage des Knäuels auf dem Startbildschirm; fehlt es (direkter Link in einen Bereich), endet die Fahrt in der Mitte
    const zielLage = () => {
      const svg = document.querySelector('.hero__wollknaeuel');
      const k = svg?.getBoundingClientRect();
      if (!k?.width) return { x: w / 2, y: h / 2, r: Math.min(w, h) * 0.08, ende: h / 2 };
      const a = svg.parentElement.getBoundingClientRect();
      // Ende des Strangs, wie ihn .hero__weiter--wolle::after vor dem ersten Scrollen zeigt (84 % bis 3.5rem darunter, ein Viertel davon)
      const oben = a.top + a.height * 0.84;
      return { x: k.left + k.width / 2, y: k.top + (k.height * 65) / 120, r: (k.width * 37) / 120, ende: oben + (a.bottom + 56 - oben) * 0.25 };
    };

    // Der Faden als Punktfolge mit Länge: von links herein, in weiten, ungleichen Bögen zum Ziel und dort hinunter,
    // wo auf der Karte der rote Faden weiterzieht
    const wegBauen = () => {
      const z = zielLage();
      const p = [[-0.08, 0.3], [0.1, 0.36], [0.34, 0.22], [0.62, 0.27], [0.79, 0.44]].map(([a, b]) => [a * w, b * h]);
      p.push([mischen(z.x, 0.79 * w, 0.5), mischen(0.44 * h, z.y, 0.62)], [z.x, z.y], [z.x, z.ende]);
      let bisZiel = 0;
      const punkte = [];
      let s = 0;
      for (let i = 0; i < p.length - 1; i++) {
        const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]];
        for (let k = i ? 1 : 0; k <= 40; k++) {
          const t = k / 40;
          const q = [0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t));
          const vor = punkte.at(-1);
          if (vor) s += Math.hypot(q[0] - vor[0], q[1] - vor[1]);
          punkte.push([...q, s]);
        }
        if (i === p.length - 3) bisZiel = s;
      }
      return { ...z, punkte, laenge: s, bisZiel };
    };
    const groesse = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      w = innerWidth;
      h = innerHeight;
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      weg = wegBauen();
      if (zu) bild();
    };

    const bild = () => {
      const { punkte, laenge, bisZiel, x: zx, y: zy, r: gross } = weg;
      ctx.clearRect(0, 0, w, h);
      const gelegt = laenge * (1 - (1 - klemmen(zeit / 850)) ** 2); // so weit liegt der Faden schon
      const t = klemmen((zeit - 350) / (GEROLLT - 350));
      const gerollt = bisZiel * mischen(weich(t), 1 - (1 - t) ** 2, 0.35); // so weit ist das Knäuel
      const r = gross * mischen(0.42, 1, Math.sqrt(gerollt / bisZiel));

      let j = 1;
      while (j < punkte.length - 1 && punkte[j][2] < gerollt) j++;
      const a = punkte[j - 1], b = punkte[j];
      const f = klemmen((gerollt - a[2]) / (b[2] - a[2] || 1));
      let x = mischen(a[0], b[0], f);
      let y = mischen(a[1], b[1], f);
      if (t === 1) { x = zx; y = zy; }

      // Loser Faden vor dem Knäuel: schwebt leicht, beim Knäuel und am Ziel liegt er fest
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let i = j; i < punkte.length && punkte[i][2] <= gelegt; i++) {
        const [px, py, s] = punkte[i];
        const lose = Math.min(1, (s - gerollt) / 160, (bisZiel - s) / 160);
        // Das Ende unter dem Ziel richtet sich auf, bis es wie auf dem Startbildschirm senkrecht hängt
        ctx.lineTo(s > bisZiel ? mischen(px, zx, weich((t - 0.6) / 0.4)) : px, py + Math.sin(s * 0.012 + zeit * 0.0022) * 7 * Math.max(0, lose));
      }
      ctx.strokeStyle = '#7a2e2a';
      ctx.lineWidth = FADEN;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      if (gelegt > gerollt) ctx.stroke();
      // Rollt nach rechts und leicht auf uns zu; am Ziel steht es genau wie auf dem Startbildschirm (Winkel 0)
      // Zuletzt wächst es über den ganzen Bildschirm, die Stränge gehen dabei in reines Rot über
      const voll = klemmen((zeit - GEROLLT + 50) / (GEFUELLT - GEROLLT + 50));
      const radius = r * ((Math.hypot(w, h) * 1.1) / gross) ** weich(voll);
      knaeuelZeichnen(ctx, x, y, radius, [0.25, 0.72, 0.65], (gerollt - bisZiel) / (gross * 1.35));
      const rot = weich((voll - 0.45) / 0.55);
      if (rot > 0) {
        ctx.globalAlpha = rot;
        ctx.fillStyle = '#7a2e2a';
        ctx.beginPath();
        ctx.arc(x, y, radius * 1.04, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    const schritt = jetzt => {
      // Bei ausgelastetem Browser lieber kurz langsamer werden, statt Zeit zu überspringen
      zeit += Math.min(34, Math.max(0, jetzt - (vorher || jetzt)));
      vorher = jetzt;
      if (zeit < DAUER) {
        bild();
        raf = requestAnimationFrame(schritt);
        return;
      }
      zeit = DAUER;
      weg = wegBauen(); // falls nachgeladene Schriften den Startbildschirm verschoben haben
      zu = true;
      bild();
      setBlendet(true);
      uhr = setTimeout(() => fertig.current?.(), AUSBLENDEN);
    };

    // Erst starten, wenn die Seite geladen und das erste Zeichnen vorbei ist
    const los = () => {
      uhr = setTimeout(() => { groesse(); raf = requestAnimationFrame(schritt); }, 350);
    };
    if (document.readyState === 'complete') los();
    else addEventListener('load', los, { once: true });
    addEventListener('resize', groesse, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(uhr);
      removeEventListener('load', los);
      removeEventListener('resize', groesse);
    };
  }, []);

  return (
    <div className={`wollintro ${blendet ? 'wollintro--blendet' : ''}`} style={{ '--dauer': `${AUSBLENDEN}ms` }} aria-hidden="true">
      <canvas ref={leinwand} />
    </div>
  );
}
