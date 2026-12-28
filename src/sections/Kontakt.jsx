import { Abschnitt, Einblenden } from './Abschnitt.jsx';

// Bewusst ohne E-Mail und Telefon: der Kontakt läuft über die Bewerbung.
// Die Fragen nehmen typische Bedenken vorweg (Voss), bevor sie gestellt werden.
export default function Kontakt({ nummer, inhalt, betont }) {
  const k = inhalt.kontakt;
  return (
    <Abschnitt id="kontakt" nummer={nummer} kopf={k.kopf} betont={betont} className="kontakt">
      {k.fragen?.length > 0 && (
        <Einblenden>
          <p className="label">{k.fragenTitel}</p>
          <dl className="fragen">
            {k.fragen.map(([f, a]) => (
              <div key={f}>
                <dt>{f}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </Einblenden>
      )}
      {/* Peak-End: Der Faden endet in einem letzten Knoten. Dort wird er «gebunden», die Höhepunkte leuchten auf
          und die Seite endet mit einer offenen Frage an die Leserin oder den Leser, nicht mit Formalitäten. */}
      <div id="ende" className="schluss">
        <span className="knoten knoten--ziel" data-faden aria-hidden="true" />
        <Einblenden>
          {k.schluss && <p className="label schluss__label">{k.schluss.label}</p>}
          {k.schluss && <p className="schluss__satz">{k.schluss.satz}</p>}
          {k.schluss?.titel && <p className="label schluss__label">{k.schluss.titel}</p>}
          {k.schluss?.hoehepunkte && (
            <ul className="schluss__peaks">
              {k.schluss.hoehepunkte.map(([z, t], i) => (
                <li key={t} style={{ '--i': i }}>
                  <strong>{z}</strong>
                  {t && <span>{t}</span>}
                </li>
              ))}
            </ul>
          )}
          <p className="kontakt__frage">{k.frage}</p>
          <p className="schluss__text">{k.text}</p>
        </Einblenden>
      </div>
    </Abschnitt>
  );
}
