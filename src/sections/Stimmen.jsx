import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Stimmen({ nummer, inhalt, betont }) {
  const s = inhalt.stimmen;
  return (
    <Abschnitt id="stimmen" nummer={nummer} titel={s.nummerTitel} betont={betont}>
      <div className="stimmen">
        {s.liste.map((z, i) => (
          <Einblenden key={z.zitat} delay={i * 0.05} className={i === 0 ? 'stimme stimme--gross' : 'stimme'}>
            <blockquote>
              <p>«{z.zitat}»</p>
              <footer>{z.von}</footer>
            </blockquote>
          </Einblenden>
        ))}
      </div>
    </Abschnitt>
  );
}
