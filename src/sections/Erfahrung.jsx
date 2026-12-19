import CountUp from '../reactbits/CountUp.jsx';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Erfahrung({ nummer, inhalt, betont }) {
  const e = inhalt.erfahrung;
  const stationen = e.auswahl ? e.auswahl.map(id => e.stationen.find(s => s.id === id)).filter(Boolean) : e.stationen.filter(s => !e.ausblenden?.includes(s.id));
  return (
    <Abschnitt id="erfahrung" nummer={nummer} titel={e.nummerTitel} betont={betont}>
      <ol className="zeitleiste">
        {stationen.map(s => (
          <li key={s.id} className="station">
            <Einblenden>
              <div className="station__raster">
                <p className="station__zeit">{s.zeitraum}</p>
                <div className="station__inhalt">
                  <h3>{s.firma}</h3>
                  <p className="station__rolle">{s.rolle}</p>
                  <ul>
                    {s.punkte.map(pt => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {s.fazit && <p className="station__fazit">{s.fazit}</p>}
                </div>
                {s.zahl && (
                  <p className="station__zahl">
                    <CountUp to={s.zahl.wert} duration={1.6} className="station__wert" />
                    <span>{s.zahl.label}</span>
                  </p>
                )}
              </div>
            </Einblenden>
          </li>
        ))}
      </ol>
    </Abschnitt>
  );
}
