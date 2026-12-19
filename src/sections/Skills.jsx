import LogoLoop from '../reactbits/LogoLoop.jsx';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

// Werkzeuge und Sprachen. Hard und Soft Skills stehen bei den Stationen und Projekten.
export default function Skills({ nummer, inhalt, betont }) {
  const s = inhalt.skills;
  const logos = s.werkzeuge.liste.map(t => ({ node: <span className="werkzeug">{t}</span>, title: t }));
  return (
    <Abschnitt id="skills" nummer={nummer} kopf={s.kopf} betont={betont}>
      <div className="werkzeug-band">
        <LogoLoop logos={logos} speed={40} gap={48} logoHeight={32} fadeOut pauseOnHover draggable={false} ariaLabel={s.werkzeuge.titel} />
      </div>
      <Einblenden>
        <div className="raster raster--2 skills-unten">
          <p className="sprachen"><span className="label">Sprachen</span>{s.sprachen}</p>
          {s.zitat && <p className="zitat-klein">«{s.zitat.text}»</p>}
        </div>
      </Einblenden>
    </Abschnitt>
  );
}
