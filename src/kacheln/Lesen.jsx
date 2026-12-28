import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import RoterFaden from '../sections/RoterFaden.jsx';

// Die geöffnete Seite: alle Bereiche gross untereinander, gestartet beim angeklickten.
// Man kann einfach weiterscrollen; «Übersicht» zoomt aus dem Bereich heraus, in dem man gerade liest.
export default function Lesen({ inhalt, bausteine, orte, start, sprung, onBereich, onZurueck, children }) {
  const [aktiv, setAktiv] = useState(start);
  const leiste = useRef(null);

  const springen = (id, behavior = 'instant') => {
    const el = document.getElementById(id);
    if (!el) return;
    const oben = id === bausteine[0] ? 0 : el.getBoundingClientRect().top + scrollY - leiste.current.offsetHeight + 1;
    scrollTo({ top: oben, behavior });
    const fokus = el.querySelector('h2') || el;
    fokus.setAttribute('tabindex', '-1');
    fokus.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    springen(sprung.id);
    // Beim direkten Aufruf verschieben nachgeladene Schriften den Text: dann nochmals ausrichten
    const y = scrollY;
    if (document.fonts?.status === 'loading') document.fonts.ready.then(() => { if (Math.abs(scrollY - y) < 2) springen(sprung.id); });
  }, [sprung]);

  useLayoutEffect(() => {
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
  }, [orte, onZurueck]);

  useEffect(() => onBereich(aktiv), [aktiv, onBereich]);

  // Die Endstation gehört zum letzten Bereich und hat keinen eigenen Eintrag in der Leiste
  const bereich = bausteine.includes(aktiv) ? aktiv : bausteine.at(-1);

  return (
    <div className="lesen">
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
        <RoterFaden />
        <span className="lesen__anfang" data-faden aria-hidden="true" />
        {children}
      </main>
      <footer className="fussband">
        <p>{inhalt.fussband}</p>
        <button type="button" className="lesen__ende" onClick={onZurueck}>Zurück zur Übersicht</button>
      </footer>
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
