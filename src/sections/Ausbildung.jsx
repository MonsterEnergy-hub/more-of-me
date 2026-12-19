import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Ausbildung({ nummer, inhalt, betont }) {
  const a = inhalt.ausbildung;
  return (
    <Abschnitt id="ausbildung" nummer={nummer} titel={a.nummerTitel} betont={betont}>
      <div className="raster raster--2">
        <ol className="liste-ausbildung">
          {a.stationen.map(s => (
            <li key={s.titel}>
              <Einblenden>
                <p className="label">{s.zeitraum}</p>
                <h3>{s.titel}</h3>
                <p>{s.text}</p>
              </Einblenden>
            </li>
          ))}
        </ol>
        <Einblenden delay={0.1}>
          <div className="module">
            <p className="label">Ausgewählte Module · Note</p>
            <ul>
              {a.module.map(m => (
                <li key={m.name}>
                  <span>{m.name}</span>
                  <span className="module__note">{m.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </Einblenden>
      </div>
    </Abschnitt>
  );
}
