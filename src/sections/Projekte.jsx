import { useRef, useState } from 'react';
import { Abschnitt, Einblenden, Mehr, Skills } from './Abschnitt.jsx';

// Diese Zeilen stehen immer da, der Rest lässt sich in der Karten-Ansicht zuklappen
const KERN = ['Ziel', 'Vorgehen', 'Ergebnis'];

// Projekte als redaktionelle Reihen: links Nummer und Titel, rechts Frage, Vorgehen, Ergebnis
// und der Hintergrund. Der rote Faden läuft durch jede Projektnummer.
export default function Projekte({ nummer, inhalt, profil, betont }) {
  const p = inhalt.projekte;
  const kurz = profil.ansicht === 'karte';
  const [gross, setGross] = useState(null);
  const dialog = useRef(null);
  const zeigen = b => { setGross(b); dialog.current?.showModal(); };
  const liste = (p.auswahl || p.liste.map(x => x.id)).map(id => p.liste.find(x => x.id === id)).filter(Boolean);
  return (
    <Abschnitt id="projekte" nummer={nummer} kopf={p.kopf} betont={betont}>
      <div className="projekte">
        {liste.map((x, i) => (
          <article key={x.id} className="projekt">
            <span className="knoten" data-faden aria-hidden="true" />
            <span className="projekt__stich" aria-hidden="true" />
            <Einblenden className="projekt__kopf">
              <span className="projekt__nr">{String(i + 1).padStart(2, '0')}</span>
              <p className="label">{x.art}</p>
              <h3 className="projekt__titel">{x.titel}</h3>
              <p className="projekt__unter">{x.untertitel}</p>
              <p className="projekt__text">{x.text}</p>
              {x.bilder?.map(b => (
                <figure key={b.src} className="projekt__bild">
                  <button type="button" onClick={() => zeigen(b)} aria-label={`${b.alt}, gross anzeigen`}>
                    <img src={b.src} width={b.masse?.[0]} height={b.masse?.[1]} alt={b.alt} loading="lazy" decoding="async" />
                  </button>
                  {b.text && <figcaption>{b.text}</figcaption>}
                </figure>
              ))}
            </Einblenden>
            <Einblenden delay={0.08} className="projekt__koerper">
              <Fall zeilen={kurz ? x.fall.filter(([k]) => KERN.includes(k)) : x.fall} />
              <Mehr zu={kurz} titel="Nutzen und Skills">
                {kurz && <Fall zeilen={x.fall.filter(([k]) => !KERN.includes(k))} />}
                {x.details?.length > 0 && (
                  <div className="projekt__details">
                    <p className="skillzeile__titel">Hintergrund</p>
                    <ul>{x.details.map(d => <li key={d}>{d}</li>)}</ul>
                  </div>
                )}
                <Skills hard={x.hard} soft={x.soft} denkweise={x.denkweise} />
              </Mehr>
            </Einblenden>
            {i < liste.length - 1 && (
              <>
                {/* Zwischenraum: der Faden verlässt den Rand und schwingt frei zum nächsten Projekt */}
                <span className="wegpunkt wegpunkt--ende" data-faden aria-hidden="true" />
                <span className={`wegpunkt wegpunkt--schwung wegpunkt--schwung-${i % 2 ? 'b' : 'a'}`} data-faden aria-hidden="true" />
              </>
            )}
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="bildzoom" onClick={() => dialog.current?.close()} onClose={() => setGross(null)}>
        {gross && <img src={gross.src} alt={gross.alt} />}
        <button type="button" className="bildzoom__zu" aria-label="Schliessen">×</button>
      </dialog>
      {p.fussnote && (
        <Einblenden>
          <p className="fussnote">{p.fussnote}</p>
        </Einblenden>
      )}
    </Abschnitt>
  );
}

function Fall({ zeilen }) {
  return (
    <dl className="projekt__fall">
      {zeilen.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
