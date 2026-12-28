import { useEffect, useRef } from 'react';

// Der rote Faden: eine Linie in der Akzentfarbe, die sich beim Scrollen durch die Seite zeichnet,
// knapp vor dem Blick der Leserin. Sie läuft durch jeden Knoten ([data-faden]): Abschnitte,
// Stationen, den Sweet Spot im Ikigai und die Projektnummern.
// Dazu das Wollknäuel rechts als Scrollbalken. Idee aus Janas Vorlage «Ravel».
// `rolle` ({ y(), hoehe(), ruht(), gesprungen() }) sagt, wie weit und worin gescrollt ist, ob die Seite gerade
// unsichtbar ist und ob sie eben zu einem Bereich gesprungen ist; ohne Angabe ist es das Fenster.
export default function RoterFaden({ rolle }) {
  const svgRef = useRef(null);
  const railRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = svg.firstElementChild;
    const main = svg.parentElement;
    const rail = railRef.current;
    const ball = rail.firstElementChild;
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
    const stand = () => (rolle ? rolle.y() : scrollY);
    let len = 0, proben = [], top = 0, raf = 0, halte = [], ist = null, weich = 0;

    const layout = () => {
      top = rolle ? main.offsetTop : main.getBoundingClientRect().top + scrollY;
      const w = main.clientWidth, h = main.scrollHeight;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.style.height = `${h}px`;
      // Position über offsetTop/offsetLeft: ignoriert die Einblend-Animationen (transform)
      const lage = e => {
        let x = e.offsetWidth / 2, y = e.offsetHeight / 2, n = e;
        while (n && n !== main) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        return n === main ? [x, y] : null;
      };
      const punkte = [...main.querySelectorAll('[data-faden]')]
        .filter(e => e.offsetParent !== null)
        .map(lage)
        .filter(Boolean)
        .filter((p, i, a) => i === 0 || p[1] > a[i - 1][1]);
      if (punkte.length < 2) { path.setAttribute('d', ''); return; }
      let [x0, y0] = punkte[0];
      let d = `M${x0} ${y0}`, wechsel = 1;
      const kurven = [];
      let stift = [x0, y0];
      const kurve = (...k) => {
        d += ` C${k.join(' ')}`;
        kurven.push([...stift, ...k]);
        stift = k.slice(4);
      };
      for (const [index, [x, y]] of punkte.slice(1).entries()) {
        const dy = y - y0;
        if (index === 0) {
          // Hero-Auslauf: erst sichtbar senkrecht aus dem Knäuel, dann weit nach links
          // schwingen und weich am ersten Kompass-Knoten ankommen.
          const breite = Math.min(w * 0.52, Math.max(90, Math.abs(x0 - x) * 0.78));
          const mitteY = y0 + dy * 0.68;
          const mitteX = Math.max(18, x0 - breite * 0.58);
          kurve(x0 + breite * 0.08, y0 + dy * 0.48, x0 + breite * 0.02, mitteY, mitteX, mitteY);
          kurve(mitteX - breite * 0.18, mitteY + dy * 0.10, x - breite * 0.12, y - dy * 0.30, x, y);
        } else {
          const m = dy * 0.55;
          // gleiche Spalte: leicht schwingen, damit es wie ein Faden wirkt und nicht wie ein Lineal
          const schwung = Math.abs(x - x0) < 4 ? Math.min(28, x0 * 0.6, dy * 0.06) * (wechsel *= -1) : 0;
          kurve(x0 + schwung, y0 + m, x + schwung, y - m, x, y);
        }
        x0 = x; y0 = y;
      }
      path.setAttribute('d', d);
      path.setAttribute('stroke-width', Math.max(2.5, Math.min(5, w * 0.0032)));
      len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      // Proben [Länge, y] selbst rechnen: getPointAtLength braucht auf der langen Seite über eine Sekunde
      proben = [[0, punkte[0][1]]];
      let summe = 0;
      for (const [ax, ay, bx, by, cx, cy, ex, ey] of kurven) {
        const n = Math.max(8, Math.ceil(Math.hypot(ex - ax, ey - ay) / 16));
        let px = ax, py = ay;
        for (let i = 1; i <= n; i++) {
          const t = i / n, u = 1 - t;
          const qx = u * u * u * ax + 3 * u * u * t * bx + 3 * u * t * t * cx + t * t * t * ex;
          const qy = u * u * u * ay + 3 * u * u * t * by + 3 * u * t * t * cy + t * t * t * ey;
          summe += Math.hypot(qx - px, qy - py);
          proben.push([summe, qy]);
          px = qx; py = qy;
        }
      }
      for (const p of proben) p[0] *= len / summe;
      // Haltestellen: Stationen und Projekte, deren Knoten der Faden erreichen kann
      halte = [...main.querySelectorAll('.knoten')]
        .map(k => ({ el: k.parentElement, kopf: k.parentElement.matches('.abschnitt__kopf'), y: lage(k)?.[1] }))
        .filter(h => h.y != null)
        .sort((a, b) => a.y - b.y)
        .map(h => ({ ...h, l: laengeBis(h.y) }));
      zeichnen();
    };

    // Länge des Fadens bis zur Höhe y (Proben sind von oben nach unten sortiert)
    const laengeBis = y => {
      let lo = 0, hi = proben.length - 1;
      if (!proben.length) return 0;
      if (y <= proben[0][1]) return 0;
      if (y >= proben[hi][1]) return len;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (proben[mid][1] < y) lo = mid; else hi = mid; }
      return proben[hi][0];
    };

    const zeichnen = () => {
      raf = 0;
      // Die Spitze liegt etwa in der Mitte des Bildschirms, also dort, wo man liest
      const ziel = stand() + innerHeight * 0.58 - top;
      const soll = laengeBis(ziel);
      if (ruhig.matches) path.style.strokeDashoffset = 0;
      else {
        // Weich nachziehen und Tempo begrenzen: in Kurven wächst der Faden sonst schneller, als man scrollt
        if (ist === null || rolle?.gesprungen() || Math.abs(soll - ist) > 2500) ist = soll;
        const d = soll - ist;
        ist += Math.sign(d) * Math.min(Math.abs(d) * 0.12, 14);
        if (Math.abs(soll - ist) < 0.5) ist = soll;
        path.style.strokeDashoffset = len - ist;
        if (ist !== soll && !weich) weich = requestAnimationFrame(() => { weich = 0; zeichnen(); });
      }
      // Der zuletzt erreichte Knoten ist aktiv: seine Station leuchtet, bis der Faden den nächsten Knoten erreicht.
      // Bei Abschnittsköpfen läuft beim Ankommen die Unterstreichung des Titels.
      let aktiv = null;
      const spitze = ruhig.matches ? laengeBis(ziel) : ist;
      for (const h of halte) if (spitze >= h.l) aktiv = h;
      for (const h of halte) {
        if (h.kopf) {
          // Unterstreichung einmal komplett abspielen; erst wer weit zurückscrollt, sieht sie wieder
          if (spitze >= h.l && !ruhig.matches) h.el.classList.add('unterstreichen');
          else if (spitze < h.l - 160) h.el.classList.remove('unterstreichen');
        } else if (h === aktiv && !ruhig.matches) h.el.classList.add('angekommen');
        else h.el.classList.remove('angekommen');
      }
      const max = (rolle ? rolle.hoehe() : document.documentElement.scrollHeight) - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, stand() / max)) : 0;
      ball.style.transform = `translateY(${p * rail.clientHeight}px) rotate(${p * 900}deg)`;
    };
    const onScroll = () => { if (!raf && !rolle?.ruht()) raf = requestAnimationFrame(zeichnen); };

    const ro = new ResizeObserver(() => layout());
    ro.observe(main);
    addEventListener('scroll', onScroll, { passive: true, capture: true }); // capture: auch, wenn das Blatt selbst scrollt
    addEventListener('load', layout);
    document.fonts?.ready.then(layout);
    layout();
    return () => { ro.disconnect(); removeEventListener('scroll', onScroll, { capture: true }); removeEventListener('load', layout); cancelAnimationFrame(raf); cancelAnimationFrame(weich); };
  }, [rolle]);

  return (
    <>
      <svg ref={svgRef} className="faden" aria-hidden="true" preserveAspectRatio="none">
        <path />
      </svg>
      <div ref={railRef} className="faden-rail" aria-hidden="true">
        <svg viewBox="0 0 22 22">
          <circle cx="11" cy="11" r="11" fill="var(--akzent)" />
          <path d="M2 8c6-4 12-4 18 0M1 12c7-4 13-4 20 0M3 17c5-3 11-3 16 0M7 1c-2 6-2 14 1 20M14 1c3 6 3 13 1 20" fill="none" stroke="rgb(0 0 0 / 0.35)" strokeWidth="1" />
        </svg>
      </div>
    </>
  );
}
