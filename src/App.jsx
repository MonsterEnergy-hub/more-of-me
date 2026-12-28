import { useState } from 'react';
import { inhalt, profil } from './lib.js';
import Hero from './sections/Hero.jsx';
import Profil from './sections/Profil.jsx';
import Erfahrung from './sections/Erfahrung.jsx';
import Projekte from './sections/Projekte.jsx';
import Ausbildung from './sections/Ausbildung.jsx';
import Stimmen from './sections/Stimmen.jsx';
import Skills from './sections/Skills.jsx';
import Mehr from './sections/Mehr.jsx';
import Kontakt from './sections/Kontakt.jsx';
import Navigation from './sections/Navigation.jsx';
import RoterFaden from './sections/RoterFaden.jsx';
import YarnIntro from './sections/YarnIntro.jsx';
import FadenKarte from './kacheln/FadenKarte.jsx';
import WollIntro from './kacheln/WollIntro.jsx';

const BAUSTEINE = { profil: Profil, erfahrung: Erfahrung, projekte: Projekte, ausbildung: Ausbildung, stimmen: Stimmen, skills: Skills, mehr: Mehr, kontakt: Kontakt };
const GROESSEN = ['s', 'm', 'l', 'xl'];
const LAYOUTS = ['standard', 'kompakt', 'fokus', 'bildfokus'];

function BausteinAnsicht({ id, nummer }) {
  const Baustein = BAUSTEINE[id];
  const optionen = profil.bausteinOptionen?.[id] || {};
  const groesse = GROESSEN.includes(optionen.groesse) ? optionen.groesse : 'l';
  const layout = LAYOUTS.includes(optionen.layout) ? optionen.layout : 'standard';
  const className = `baustein baustein--groesse-${groesse} baustein--${layout}`;
  const inhaltsteil = <Baustein nummer={nummer} inhalt={inhalt} profil={profil} betont={profil.betonen?.includes(id)} />;

  if (optionen.einklappbar) {
    return (
      <details className={`${className} baustein--einklappbar`} open={optionen.offen !== false}>
        <summary className="baustein__summary">
          <span>{inhalt[id].kopf.nav}</span>
          <span className="baustein__toggle" aria-hidden="true" />
        </summary>
        {inhaltsteil}
      </details>
    );
  }

  return <div className={className}>{inhaltsteil}</div>;
}

const liste = (profil.bausteine || []).filter(id => BAUSTEINE[id]);
const bereiche = liste.map((id, i) => <BausteinAnsicht key={id} id={id} nummer={i + 1} />);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  if (profil.ansicht === 'karte') {
    return (
      <>
        {!introDone && <WollIntro onComplete={() => setIntroDone(true)} />}
        <FadenKarte inhalt={inhalt} profil={profil} bausteine={liste}>{bereiche}</FadenKarte>
      </>
    );
  }
  return (
    <>
      {!introDone && <YarnIntro onComplete={() => setIntroDone(true)} />}
      <Navigation inhalt={inhalt} bausteine={liste} />
      <main id="top">
        <RoterFaden />
        <Hero inhalt={inhalt} profil={profil} erstesZiel={liste[0]} />
        {bereiche}
      </main>
      <footer className="fussband">
        <p>{inhalt.fussband}</p>
        <span className="fussband__name">{inhalt.person.name}</span>
      </footer>
    </>
  );
}
