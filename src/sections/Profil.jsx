import ScrollReveal from '../reactbits/ScrollReveal.jsx';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Profil({ nummer, inhalt, betont }) {
  const p = inhalt.profil;
  return (
    <Abschnitt id="profil" nummer={nummer} kopf={p.kopf} betont={betont}>
      <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={4} baseRotation={0} containerClassName="kernsatz" textClassName="kernsatz__text">
        {p.kernsatz}
      </ScrollReveal>
      <div className="raster raster--2 kompass">
        <Einblenden className="kompass__links">
          <span className="wegpunkt" style={{ top: '6%' }} data-faden aria-hidden="true" />
          <Ikigai felder={p.ikigai} mitte={p.sweetSpot} />
        </Einblenden>
        <Einblenden delay={0.1}>
          <blockquote className="leitbild">{p.nordstern}</blockquote>
          {p.staerke && <p className="staerke">{p.staerke}</p>}
          {p.text.map(t => <p key={t}>{t}</p>)}
          {p.frage && <p className="kompass__frage">{p.frage}</p>}
          <ol className="wegleiste" aria-label="Mein Weg">
            {p.weg.map((w, i) => (
              <li key={w}>
                {i > 0 && <span className="wegleiste__pfeil" aria-hidden="true">→</span>}
                <span className="wegleiste__schritt">{w}</span>
              </li>
            ))}
          </ol>
        </Einblenden>
        {/* Wegpunkte in der Spaltenlücke: der Faden verlässt das Ikigai nach rechts unten und läuft zwischen den Spalten hinab */}
        <span className="wegpunkt wegpunkt--luecke wegpunkt--luecke-unten" data-faden aria-hidden="true" />
      </div>
    </Abschnitt>
  );
}

// Ikigai als vier überlappende Kreise; in der Mitte läuft der rote Faden durch den Sweet Spot
export function Ikigai({ felder, mitte }) {
  const pos = ['oben', 'rechts', 'unten', 'links'];
  return (
    <figure className="ikigai" aria-label={`Ikigai. Sweet Spot: ${mitte}`}>
      <p className="label ikigai__titel">Mein Ikigai</p>
      <div className="ikigai__kreise" aria-hidden="true">
        {pos.map((p, i) => (
          <span key={p} className={`ikigai__kreis ikigai__kreis--${p}`}>
            <span className="ikigai__name">{felder[i]?.kurz || felder[i]?.feld}</span>
          </span>
        ))}
        <span className="ikigai__mitte" data-faden />
        <span className="wegpunkt wegpunkt--luecke wegpunkt--luecke-oben" data-faden aria-hidden="true" />
        <span className="wegpunkt wegpunkt--aus" data-faden aria-hidden="true" />
      </div>
      <p className="ikigai__sweet"><span className="label">Sweet Spot</span>{mitte}</p>
      <dl className="ikigai__felder">
        {felder.map((f, i) => (
          <div key={f.feld} className={`ikigai__feld ikigai__feld--${pos[i]}`}>
            <dt>{f.feld}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
