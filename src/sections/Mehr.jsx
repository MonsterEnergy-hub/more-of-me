import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Mehr({ nummer, inhalt, betont }) {
  const m = inhalt.mehr;
  return (
    <Abschnitt id="mehr" nummer={nummer} titel={m.nummerTitel} betont={betont}>
      <Einblenden>
        <blockquote className="mehr__zitat">«{m.zitat}»</blockquote>
      </Einblenden>
      <Einblenden delay={0.1}>
        <ul className="chips">
          {m.interessen.map(i => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p className="mehr__inspiration">{m.inspiration}</p>
      </Einblenden>
    </Abschnitt>
  );
}
