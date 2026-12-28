import CountUp from '../reactbits/CountUp.jsx';
import { Abschnitt, Einblenden, Mehr, Skills } from './Abschnitt.jsx';

export default function Erfahrung({ nummer, inhalt, profil, betont }) {
  const e = inhalt.erfahrung;
  const stationen = e.auswahl ? e.auswahl.map(id => e.stationen.find(s => s.id === id)).filter(Boolean) : e.stationen.filter(s => !e.ausblenden?.includes(s.id));
  const bruecke = profil.ansicht === 'karte' && e.ikigai;
  const wort = id => bruecke && bruecke.liste.find(w => w.stationen.includes(id))?.wort;
  return (
    <Abschnitt id="erfahrung" nummer={nummer} kopf={e.kopf} betont={betont}>
      {bruecke && (
        <Einblenden className="ikigaiwege">
          <p className="label">{bruecke.titel}</p>
          <dl>
            {bruecke.liste.map(w => (
              <div key={w.wort}>
                <dt>{w.wort}</dt>
                <dd><strong>{w.kurz}</strong>{w.text}</dd>
              </div>
            ))}
          </dl>
        </Einblenden>
      )}
      <ol className="zeitleiste">
        {stationen.map(s => (
          <li key={s.id} className="station">
            <span className="knoten knoten--klein" data-faden aria-hidden="true" />
            <Einblenden>
              <div className="station__raster">
                <div className="station__seite">
                  <p className="station__zeit">{s.zeitraum}</p>
                  {wort(s.id) && <p className="station__wort">{wort(s.id)}</p>}
                  {s.zahl && (
                    <p className="station__zahl">
                      <CountUp to={s.zahl.wert} duration={1.6} className="station__wert" />
                      <span>{s.zahl.label}</span>
                    </p>
                  )}
                </div>
                <div className="station__inhalt">
                  <h3>{s.firma}</h3>
                  <p className="station__rolle">{s.rolle}</p>
                  {s.kontext && <p className="station__kontext">{s.kontext}</p>}
                  {profil.ansicht !== 'karte' && <Punkte liste={s.punkte} />}
                  {s.zitat && (
                    <blockquote className="station__zitat">
                      «{s.zitat.text}» <cite>{s.zitat.von}</cite>
                    </blockquote>
                  )}
                  <Mehr zu={profil.ansicht === 'karte'} titel="Aufgaben und Skills">
                    {profil.ansicht === 'karte' && <Punkte liste={s.punkte} />}
                    <Skills hard={s.hard} soft={s.soft} denkweise={s.denkweise} />
                  </Mehr>
                </div>
              </div>
            </Einblenden>
          </li>
        ))}
      </ol>
    </Abschnitt>
  );
}

function Punkte({ liste }) {
  return <ul className="station__punkte">{liste.map(pt => <li key={pt}>{pt}</li>)}</ul>;
}
