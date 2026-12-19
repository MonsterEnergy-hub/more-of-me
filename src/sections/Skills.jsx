import LogoLoop from '../reactbits/LogoLoop.jsx';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Skills({ nummer, inhalt, betont }) {
  const s = inhalt.skills;
  const logos = s.werkzeuge.liste.map(t => ({ node: <span className="werkzeug">{t}</span>, title: t }));
  return (
    <Abschnitt id="skills" nummer={nummer} titel={s.nummerTitel} betont={betont}>
      <div className="raster raster--2">
        <Einblenden>
          <h3>{s.menschen.titel}</h3>
          <ul className="liste-punkte">
            {s.menschen.punkte.map(p => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Einblenden>
        <Einblenden delay={0.1}>
          <h3>Sprachen und Haltung</h3>
          <p className="sprachen">{s.sprachen}</p>
          {s.zitat && <p className="zitat-klein">«{s.zitat.text}»</p>}
        </Einblenden>
      </div>
      <div className="werkzeug-band">
        <LogoLoop logos={logos} speed={40} gap={48} logoHeight={32} fadeOut pauseOnHover draggable={false} ariaLabel={s.werkzeuge.titel} />
      </div>
    </Abschnitt>
  );
}
