import ScrollReveal from '../reactbits/ScrollReveal.jsx';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Profil({ nummer, inhalt, betont }) {
  const p = inhalt.profil;
  return (
    <Abschnitt id="profil" nummer={nummer} titel={p.nummerTitel} betont={betont}>
      <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={4} baseRotation={0} containerClassName="kernsatz" textClassName="kernsatz__text">
        {p.kernsatz}
      </ScrollReveal>
      <div className="raster raster--2">
        <Einblenden>
          <blockquote className="leitbild">{p.leitbild}</blockquote>
        </Einblenden>
        <Einblenden delay={0.1}>
          {p.text.map(t => (
            <p key={t}>{t}</p>
          ))}
          <p className="fokus">
            <span className="label">Fokus</span> {p.fokus}
          </p>
        </Einblenden>
      </div>
    </Abschnitt>
  );
}
