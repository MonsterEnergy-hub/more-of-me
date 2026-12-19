import AnimatedContent from '../reactbits/AnimatedContent.jsx';

// Gemeinsamer Rahmen: «01 —— PROFIL & Kompass», wie die Abschnittstitel im CV
export function Abschnitt({ id, nummer, titel, betont, children, className = '' }) {
  const [haupt, kursiv] = titel;
  return (
    <section id={id} className={`abschnitt ${betont ? 'abschnitt--betont' : ''} ${className}`}>
      <Einblenden>
        <h2 className="abschnitt__titel">
          <span className="abschnitt__nr">{String(nummer).padStart(2, '0')}</span>
          <span className="abschnitt__linie" aria-hidden="true" />
          <span>
            {haupt} <em>&amp; {kursiv}</em>
          </span>
        </h2>
      </Einblenden>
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
