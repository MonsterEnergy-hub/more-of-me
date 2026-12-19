import { Abschnitt, Einblenden, Skills } from './Abschnitt.jsx';

// Projekte als redaktionelle Reihen: links Nummer und Titel, rechts Frage, Vorgehen, Ergebnis
// und der Hintergrund. Der rote Faden läuft durch jede Projektnummer.
export default function Projekte({ nummer, inhalt, betont }) {
  const p = inhalt.projekte;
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
            </Einblenden>
            <Einblenden delay={0.08} className="projekt__koerper">
              <dl className="projekt__fall">
                {x.fall.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {x.details?.length > 0 && (
                <div className="projekt__details">
                  <p className="skillzeile__titel">Hintergrund</p>
                  <ul>{x.details.map(d => <li key={d}>{d}</li>)}</ul>
                </div>
              )}
              <Skills hard={x.hard} soft={x.soft} denkweise={x.denkweise} />
            </Einblenden>
          </article>
        ))}
      </div>
      {p.fussnote && (
        <Einblenden>
          <p className="fussnote">{p.fussnote}</p>
        </Einblenden>
      )}
    </Abschnitt>
  );
}
