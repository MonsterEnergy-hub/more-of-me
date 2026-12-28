import { useEffect, useId, useRef } from 'react';

// Gitter aus Kacheln. Es ist höchstens eine offen; ihr Inhalt erscheint in voller Breite direkt unter ihrer Reihe.
// Das löst allein das CSS: Der Inhalt steht im DOM gleich nach seiner Kachel und nimmt alle Spalten ein,
// `grid-auto-flow: dense` füllt die Lücke mit den folgenden Kacheln auf.
export default function Kachelgitter({ eintraege, offen, onWechsel, ebene = 2, className = '' }) {
  const basis = useId();
  const gitter = useRef(null);
  const bereit = useRef(false);
  const Titel = `h${ebene}`;

  // Nach dem Öffnen die Kachel nach oben holen, damit ihr Inhalt sichtbar ist
  useEffect(() => {
    if (!bereit.current) {
      bereit.current = true;
      if (!offen) return;
    }
    if (offen) gitter.current?.querySelector('[data-offen]')?.scrollIntoView({ block: 'start' });
  }, [offen]);

  const schliessen = id => {
    onWechsel(null);
    const knopf = document.getElementById(`${basis}-${id}`);
    knopf?.focus({ preventScroll: true });
    requestAnimationFrame(() => knopf?.scrollIntoView({ block: 'nearest' }));
  };

  return (
    <div ref={gitter} className={`kacheln ${className}`}>
      {eintraege.flatMap(e => {
        const istOffen = e.id === offen;
        const kachel = (
          <Titel key={e.id} className="kachel" data-offen={istOffen || undefined}>
            <button
              type="button"
              id={`${basis}-${e.id}`}
              aria-expanded={istOffen}
              aria-controls={istOffen ? `${basis}-${e.id}-inhalt` : undefined}
              onClick={() => (istOffen ? schliessen(e.id) : onWechsel(e.id))}
            >
              {e.bild && <img className="kachel__bild" src={e.bild} alt="" />}
              {e.marke && <span className="kachel__marke">{e.marke}</span>}
              <span className="kachel__titel">{e.titel}</span>
              <span className="kachel__text">{e.text}</span>
              <span className="kachel__plus" aria-hidden="true" />
            </button>
          </Titel>
        );
        if (!istOffen) return [kachel];
        return [
          kachel,
          <div key={`${e.id}-inhalt`} id={`${basis}-${e.id}-inhalt`} className="kachelinhalt" role="region" aria-labelledby={`${basis}-${e.id}`}>
            {e.inhalt()}
            <button type="button" className="kachelinhalt__zu" onClick={() => schliessen(e.id)}>
              {e.titel} schliessen
            </button>
          </div>,
        ];
      })}
    </div>
  );
}
