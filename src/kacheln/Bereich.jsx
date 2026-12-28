import { useEffect, useRef } from 'react';
import { Knaeuel } from './FadenKarte.jsx';

// Ein geöffneter Bereich, bildschirmfüllend. Der Faden kommt von oben herein, läuft beim Lesen am linken Rand mit
// und führt unten zum nächsten Bereich.
export default function Bereich({ titel, name, vorher, nachher, onGehen, children }) {
  const rahmen = useRef(null);
  const blatt = useRef(null);
  const pfad = useRef(null);
  const kopf = useRef(null);

  useEffect(() => {
    kopf.current.focus({ preventScroll: true });
    const el = rahmen.current;
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let len = 0;
    const zeichnen = () => {
      const anteil = Math.min(1, (el.scrollTop + el.clientHeight * 0.7) / blatt.current.offsetHeight);
      const amEnde = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
      pfad.current.style.strokeDashoffset = ruhig || amEnde ? 0 : len * (1 - anteil);
    };
    const layout = () => {
      const h = blatt.current.offsetHeight;
      // sanfte Wellen im Seitenrand, 12 px breit
      let d = 'M12 0';
      const n = Math.max(2, Math.round(h / 260));
      for (let i = 0; i < n; i++) {
        const y = (h / n) * i, dy = h / n, x = i % 2 ? 3 : 21;
        d += ` C${x} ${y + dy * 0.35} ${x} ${y + dy * 0.65} 12 ${y + dy}`;
      }
      pfad.current.setAttribute('d', d);
      len = pfad.current.getTotalLength();
      pfad.current.style.strokeDasharray = len;
      zeichnen();
    };
    const ro = new ResizeObserver(layout);
    ro.observe(blatt.current);
    layout();
    el.addEventListener('scroll', zeichnen, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener('scroll', zeichnen); };
  }, []);

  useEffect(() => {
    const onTaste = e => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onGehen(null);
    };
    addEventListener('keydown', onTaste);
    return () => removeEventListener('keydown', onTaste);
  }, [onGehen]);

  return (
    <div ref={rahmen} className="bereich" role="dialog" aria-modal="true" aria-label={name}>
      <button type="button" className="bereich__zurueck" onClick={() => onGehen(null)}>
        <Knaeuel /> Übersicht
      </button>
      <div ref={blatt} className="bereich__blatt">
        <svg className="bereich__faden" aria-hidden="true"><path ref={pfad} /></svg>
        <h2 ref={kopf} tabIndex={-1} className="bereich__titel">
          {titel[0]} <em>{titel[1]}</em>
        </h2>
        {children}
        <nav className="bereich__weiter" aria-label="Am Faden weiter">
          <button type="button" className="bereich__naechster" onClick={() => onGehen(nachher ? nachher.id : null)}>
            <Knaeuel />
            <span>
              <small>{nachher ? 'Weiter am Faden' : 'Zurück zur'}</small>
              {nachher ? nachher.titel : 'Übersicht'}
            </span>
          </button>
          {vorher && (
            <button type="button" className="bereich__vorher" onClick={() => onGehen(vorher.id)}>
              Zurück zu {vorher.titel}
            </button>
          )}
        </nav>
      </div>
    </div>
  );
}
