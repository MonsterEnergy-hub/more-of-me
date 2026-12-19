import { istPlatzhalter } from '../lib.js';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Kontakt({ nummer, inhalt, betont }) {
  const k = inhalt.kontakt;
  const { email, telefon } = inhalt.person;
  return (
    <Abschnitt id="kontakt" nummer={nummer} titel={k.nummerTitel} betont={betont} className="kontakt">
      <Einblenden>
        <p className="kontakt__frage">{k.frage}</p>
        <p>{k.text}</p>
        <div className="kontakt__aktionen">
          {istPlatzhalter(email) ? (
            <mark className="platzhalter">{email}</mark>
          ) : (
            <a className="knopf" href={`mailto:${email}`}>
              {k.button}
            </a>
          )}
          {istPlatzhalter(telefon) ? <mark className="platzhalter">{telefon}</mark> : <a href={`tel:${telefon.replace(/\s/g, '')}`}>{telefon}</a>}
        </div>
      </Einblenden>
    </Abschnitt>
  );
}
