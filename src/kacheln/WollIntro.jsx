import { useEffect, useRef, useState } from 'react';
import { knaeuelZeichnen } from './wolle.js';
import { klemmen, mischen, weich } from './karte.js';

const LEGEN = 850; // der Faden liegt
const ROLLEN = [250, 2250]; // das Knäuel rollt von … bis
const WACHSEN = [1980, 2950]; // beginnt schon beim Ausrollen, damit nirgends ein Halt entsteht
const AUSBLENDEN = 620;
const SCHAERFE = 4; // das liegende Knäuel ist für das Wachsen grösser gezeichnet
const ACHSE = [0.25, 0.72, 0.65]; // rollt nach rechts und leicht auf uns zu
const FADEN = 6; // so dick wie der Strang unter dem Knäuel auf dem Startbildschirm

// Ladebildschirm der Karten-Ansicht: Ein loser Faden legt sich über den Bildschirm, ein Knäuel rollt ihm nach,
// wickelt ihn auf und wächst dabei. Dort, wo das Knäuel des Startbildschirms liegt, füllt es kurz den ganzen
// Bildschirm rot, und aus dem Rot erscheint weich die Seite.
// Wachsen und Ausblenden laufen als Web Animations: Die stocken auch dann nicht, wenn der Browser gerade rechnet.
export default function WollIntro({ onComplete }) {
  const rahmen = useRef(null);
  const fadenBild = useRef(null);
  const ball = useRef(null);
  const wachs = useRef(null);
  const rollBild = useRef(null);
  const liegeBild = useRef(null);
  const rot = useRef(null);
  const fertig = useRef(onComplete);
  const [voll, setVoll] = useState(false);
  fertig.current = onComplete;

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fertig.current?.();
      return;
    }
    const ctx = fadenBild.current.getContext('2d');
    const rollCtx = rollBild.current.getContext('2d');
    let w = 0, h = 0, raf = 0, uhr = 0, vorher = 0, zeit = 0, weg = null, waechst = false;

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
        for (let k = i ? 1 : 0; k <= 24; k++) {
          const t = k / 24;
          const q = [0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t));
          const vor = punkte.at(-1);
          if (vor) s += Math.hypot(q[0] - vor[0], q[1] - vor[1]);
          punkte.push([...q, s]);
        }
        if (i === p.length - 3) bisZiel = s;
      }
      return { ...z, punkte, laenge: s, bisZiel };
    };

    // Leinwand für ein Knäuel mit Radius r, die Mitte liegt im Nullpunkt von `.wollintro__ball`
    const einrichten = (canvas, r, schaerfe) => {
      const halb = Math.ceil(r * 1.1);
      canvas.width = canvas.height = Math.round(2 * halb * schaerfe);
      canvas.style.cssText = `left:${-halb}px;top:${-halb}px;width:${2 * halb}px;height:${2 * halb}px`;
      const c = canvas.getContext('2d');
      c.setTransform(schaerfe, 0, 0, schaerfe, halb * schaerfe, halb * schaerfe);
      return halb;
    };
    let halb = 0;
    const groesse = () => {
      if (waechst) return;
      w = innerWidth;
      h = innerHeight;
      fadenBild.current.width = w;
      fadenBild.current.height = h;
      weg = wegBauen();
      halb = einrichten(rollBild.current, weg.r, Math.min(1.5, devicePixelRatio || 1));
      einrichten(liegeBild.current, weg.r, SCHAERFE);
      knaeuelZeichnen(liegeBild.current.getContext('2d'), 0, 0, weg.r, ACHSE, 0);
      liegeBild.current.style.opacity = 0;
      const d = weg.r * 2.1;
      rot.current.style.cssText = `left:${-d / 2}px;top:${-d / 2}px;width:${d}px;height:${d}px`;
    };

    const wachsen = () => {
      waechst = true;
      const dauer = WACHSEN[1] - WACHSEN[0];
      // Gleichmässiges Wachsen: jeder Schritt vervielfacht die Grösse, mit weichem Anlauf
      const ganz = (Math.hypot(w, h) * 1.1) / weg.r;
      const stufen = Array.from({ length: 31 }, (_, i) => ({ transform: `scale(${ganz ** ((i / 30) ** 1.7)})` }));
      wachs.current.animate(stufen, { duration: dauer, fill: 'forwards' });
      rot.current.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1, offset: 0.92 }, { opacity: 1 }], { duration: dauer, fill: 'forwards' })
        .finished.then(() => {
          // Jetzt ist alles rot: dahinter die Seite zeigen und erst danach ausblenden
          setVoll(true);
          uhr = setTimeout(() => {
            rahmen.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: AUSBLENDEN, easing: 'cubic-bezier(.4, 0, .4, 1)', fill: 'forwards' })
              .finished.then(() => fertig.current?.(), () => {});
          }, 90);
        }, () => {});
    };

    const bild = () => {
      const { punkte, laenge, bisZiel, x: zx, y: zy, r: gross } = weg;
      ctx.clearRect(0, 0, w, h);
      const gelegt = laenge * (1 - (1 - klemmen(zeit / LEGEN)) ** 2); // so weit liegt der Faden schon
      const t = klemmen((zeit - ROLLEN[0]) / (ROLLEN[1] - ROLLEN[0]));
      const gerollt = bisZiel * mischen(weich(t), 1 - (1 - t) ** 2, 0.4); // so weit ist das Knäuel

      let j = 1;
      while (j < punkte.length - 1 && punkte[j][2] < gerollt) j++;
      const a = punkte[j - 1], b = punkte[j];
      const f = klemmen((gerollt - a[2]) / (b[2] - a[2] || 1));
      const x = t === 1 ? zx : mischen(a[0], b[0], f);
      const y = t === 1 ? zy : mischen(a[1], b[1], f);

      // Loser Faden vor dem Knäuel: schwebt leicht, beim Knäuel und am Ziel liegt er fest
      if (gelegt > gerollt) {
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
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      ball.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (t < 1) {
        rollCtx.clearRect(-halb, -halb, 2 * halb, 2 * halb);
        knaeuelZeichnen(rollCtx, 0, 0, gross * mischen(0.42, 1, Math.sqrt(gerollt / bisZiel)), ACHSE, (gerollt - bisZiel) / (gross * 1.35));
      } else {
        // Liegt: das scharfe, grosse Bild übernimmt
        liegeBild.current.style.opacity = 1;
        rollBild.current.style.opacity = 0;
      }
      return t < 1;
    };

    const schritt = jetzt => {
      // Bei ausgelastetem Browser lieber kurz langsamer werden, statt Zeit zu überspringen
      zeit += Math.min(50, Math.max(0, jetzt - (vorher || jetzt)));
      vorher = jetzt;
      if (!waechst && zeit >= WACHSEN[0]) wachsen();
      if (bild()) raf = requestAnimationFrame(schritt);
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
    <div ref={rahmen} className={`wollintro ${voll ? 'wollintro--voll' : ''}`} aria-hidden="true">
      <canvas ref={fadenBild} className="wollintro__faden" />
      <div ref={ball} className="wollintro__ball">
        <div ref={wachs}>
          <canvas ref={rollBild} />
          <canvas ref={liegeBild} />
          <span ref={rot} />
        </div>
      </div>
    </div>
  );
}
