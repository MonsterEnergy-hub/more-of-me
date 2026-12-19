import { Abschnitt, Einblenden } from './Abschnitt.jsx';

// Bewusst ohne E-Mail und Telefon: der Kontakt läuft über die Bewerbung
export default function Kontakt({ nummer, inhalt, betont }) {
  const k = inhalt.kontakt;
  return (
    <Abschnitt id="kontakt" nummer={nummer} titel={k.nummerTitel} betont={betont} className="kontakt">
      <Einblenden>
        <p className="kontakt__frage">{k.frage}</p>
        <p>{k.text}</p>
      </Einblenden>
    </Abschnitt>
  );
}
