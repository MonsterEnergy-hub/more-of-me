import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import RoterFaden from '../sections/RoterFaden.jsx';

// Die geöffnete Seite: alle Bereiche gross untereinander, gestartet beim angeklickten.
// Man kann einfach weiterscrollen; «Übersicht» zoomt aus dem Bereich heraus, in dem man gerade liest.
// Während der Zoomfahrt (`flug`) ist die Seite ein festes Blatt so gross wie der Bildschirm, das die Karte
// verkleinert und bewegt. Auf der Karte liegt dieses Blatt unsichtbar bereit (`bereit`). Gescrollt ist dann das Blatt selbst (`seite`) statt das Fenster.
export default function Lesen({ inhalt, bausteine, orte, start, sprung, bereit, flug, blatt, seite, onBereich, onZurueck, onStart, children }) {
  const [aktiv, setAktiv] = useState(start);
  const leiste = useRef(null);
  const imFlug = useRef(flug);
  imFlug.current = flug;
  const ruht = useRef(bereit);
  ruht.current = bereit;
  const gesprungen = useRef(false); // im Blatt: der Faden steht sofort am neuen Ort, statt nachzuziehen
  const rolle = useMemo(() => ({
    y: () => (imFlug.current ? seite.current.scrollTop : scrollY),
    hoehe: () => seite.current?.scrollHeight ?? 0,
    ruht: () => ruht.current,
    gesprungen: () => { const g = gesprungen.current; gesprungen.current = false; return g; },
  }), [seite]);

  const springen = (id, behavior = 'instant') => {
    const el = document.getElementById(id);
    if (!el) return;
    const oben = id === bausteine[0] ? 0 : el.getBoundingClientRect().top + rolle.y() - leiste.current.offsetHeight + 1;
    (imFlug.current ? seite.current : window).scrollTo({ top: oben, behavior });
    gesprungen.current = imFlug.current;
    const fokus = el.querySelector('h2') || el;
    fokus.setAttribute('tabindex', '-1');
    fokus.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    if (!sprung.id) return;
    setAktiv(sprung.id);
    springen(sprung.id);
    // Beim direkten Aufruf verschieben nachgeladene Schriften den Text: dann nochmals ausrichten
    const y = scrollY;
    if (document.fonts?.status === 'loading') document.fonts.ready.then(() => { if (!imFlug.current && Math.abs(scrollY - y) < 2) springen(sprung.id); });
  }, [sprung]);

  useLayoutEffect(() => {
    if (flug) return;
    let raf = 0;
    const pruefen = () => {
      raf = 0;
      let jetzt = orte[0];
      for (const id of orte) if (document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4) jetzt = id;
      setAktiv(jetzt);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pruefen); };
    const onTaste = e => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onZurueck();
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onTaste);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onTaste); cancelAnimationFrame(raf); };
  }, [orte, onZurueck, flug]);

  useEffect(() => onBereich(aktiv), [aktiv, onBereich]);

  // Ganz oben weiter nach oben scrollen führt zurück auf die Karte und von dort zum Start.
  // Nur eine neue Bewegung zählt: der Schwung vom Hochscrollen soll nicht aus Versehen hinausführen.
  useEffect(() => {
    if (flug) return;
    let letztes = 0; // Zeit des letzten Rad-Ereignisses
    let frisch = false;
    let weg = 0;
    let finger = null;
    const frei = () => scrollY <= 1 && !document.querySelector('dialog[open]');
    const onRad = e => {
      if (e.timeStamp - letztes > 180) { frisch = frei(); weg = 0; }
      letztes = e.timeStamp;
      if (e.ctrlKey || e.deltaY >= 0 || !frei()) { frisch = false; return; }
      weg -= e.deltaY * (e.deltaMode === 1 ? 30 : 1);
      if (frisch && weg > 40) onZurueck();
    };
    const onFinger = e => { finger = e.touches.length === 1 && frei() ? e.touches[0] : null; };
    const onZug = e => {
      if (!finger || !frei()) return;
      const t = e.touches[0];
      const tief = t.clientY - finger.clientY;
      if (tief > 70 && tief > 2 * Math.abs(t.clientX - finger.clientX)) { finger = null; onZurueck(); }
    };
    const onTaste = e => {
      if ((e.key === 'ArrowUp' || e.key === 'PageUp') && !e.repeat && frei()) { e.preventDefault(); onZurueck(); }
    };
    addEventListener('wheel', onRad, { passive: true });
    addEventListener('touchstart', onFinger, { passive: true });
    addEventListener('touchmove', onZug, { passive: true });
    addEventListener('keydown', onTaste);
    return () => {
      removeEventListener('wheel', onRad);
      removeEventListener('touchstart', onFinger);
      removeEventListener('touchmove', onZug);
      removeEventListener('keydown', onTaste);
    };
  }, [onZurueck, flug]);

  // Die Endstation gehört zum letzten Bereich und hat keinen eigenen Eintrag in der Leiste
  const bereich = bausteine.includes(aktiv) ? aktiv : bausteine.at(-1);

  return (
    <div ref={blatt} inert={bereit} className={`blatt ${flug ? 'blatt--flug' : ''} ${bereit ? 'blatt--bereit' : ''}`}>
      <div ref={seite} className="lesen">
        <nav ref={leiste} className="lesen__leiste" aria-label="Bereiche">
          <button type="button" className="lesen__zurueck" onClick={onZurueck}>
            <Knaeuel /> Übersicht
          </button>
          <ul>
            {bausteine.map(id => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={id === bereich || undefined}
                  onClick={e => { e.preventDefault(); springen(id, 'auto'); }}
                >
                  {inhalt[id].kopf.nav}
                </a>
              </li>
            ))}
          </ul>
          <span className="lesen__jetzt" aria-hidden="true">{inhalt[bereich].kopf.nav}</span>
        </nav>
        <main>
          <RoterFaden rolle={rolle} />
          <span className="lesen__anfang" data-faden aria-hidden="true" />
          <button type="button" className="lesen__hoch" onClick={onStart}>
            <span aria-hidden="true">↑</span> Zum Start
          </button>
          {children}
        </main>
        <footer className="fussband">
          <p>{inhalt.fussband}</p>
          <button type="button" className="lesen__ende" onClick={onZurueck}>Zurück zur Übersicht</button>
        </footer>
      </div>
    </div>
  );
}

export function Knaeuel() {
  return (
    <svg viewBox="0 0 22 22" aria-hidden="true">
      <circle cx="11" cy="11" r="11" fill="var(--akzent)" />
      <path d="M2 8c6-4 12-4 18 0M1 12c7-4 13-4 20 0M3 17c5-3 11-3 16 0M7 1c-2 6-2 14 1 20M14 1c3 6 3 13 1 20" fill="none" stroke="rgb(0 0 0 / 0.35)" strokeWidth="1" />
    </svg>
  );
}
