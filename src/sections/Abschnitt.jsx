import AnimatedContent from '../reactbits/AnimatedContent.jsx';

// Gemeinsamer Rahmen: kleine Zeile «01 — Kompass» und darunter der Titel als echte Überschrift.
// Der Knoten links ist ein Fixpunkt für den roten Faden.
export function Abschnitt({ id, nummer, kopf, betont, children, className = '' }) {
  const [a, kursiv] = kopf.titel;
  return (
    <section id={id} className={`abschnitt ${betont ? 'abschnitt--betont' : ''} ${className}`}>
      <header className="abschnitt__kopf">
        <span className="knoten" data-faden aria-hidden="true" />
        <p className="abschnitt__marke">
          <span className="abschnitt__nr">{String(nummer).padStart(2, '0')}</span>
          <span className="abschnitt__linie" aria-hidden="true" />
          <span>{kopf.nav}</span>
        </p>
        <Einblenden>
          <h2 className="abschnitt__titel">
            {a} <em>{kursiv}</em>
          </h2>
        </Einblenden>
      </header>
      {children}
    </section>
  );
}

// Einheitliches, sanftes Einblenden für alle Bausteine
export function Einblenden({ children, delay = 0, className }) {
  return (
    <AnimatedContent distance={40} duration={0.9} ease="power3.out" delay={delay} threshold={0.15} className={className}>
      {children}
    </AnimatedContent>
  );
}

// Auf der Karten-Ansicht startet jeder Eintrag kurz; Details öffnen sich auf Klick. Sonst steht alles offen da.
export function Mehr({ zu, titel, children }) {
  if (!zu) return children;
  return (
    <details className="mehrdetails">
      <summary>{titel}</summary>
      {children}
    </details>
  );
}

// Hard Skills, Soft Skills und Denkweise: bei jeder Station und jedem Projekt gleich dargestellt
export function Skills({ hard, soft, denkweise }) {
  return (
    <div className="skillzeile">
      {hard?.length > 0 && (
        <div>
          <p className="skillzeile__titel">Hard Skills</p>
          <ul className="chips chips--klein">{hard.map(s => <li key={s}>{s}</li>)}</ul>
        </div>
      )}
      {soft?.length > 0 && (
        <div>
          <p className="skillzeile__titel">Soft Skills</p>
          <ul className="chips chips--klein chips--soft">{soft.map(s => <li key={s}>{s}</li>)}</ul>
        </div>
      )}
      {denkweise && (
        <p className="denkweise">
          <span className="skillzeile__titel">Denkweise</span>
          {denkweise}
        </p>
      )}
    </div>
  );
}
