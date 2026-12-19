import { Abschnitt, Einblenden } from './Abschnitt.jsx';

// Bewusst ohne E-Mail und Telefon: der Kontakt läuft über die Bewerbung.
// Die Fragen nehmen typische Bedenken vorweg (Voss), bevor sie gestellt werden.
export default function Kontakt({ nummer, inhalt, betont }) {
  const k = inhalt.kontakt;
  return (
    <Abschnitt id="kontakt" nummer={nummer} titel={k.nummerTitel} betont={betont} className="kontakt">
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
      <Einblenden>
        <p className="kontakt__frage">{k.frage}</p>
        <p>{k.text}</p>
      </Einblenden>
    </Abschnitt>
  );
}
