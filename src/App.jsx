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

const BAUSTEINE = { profil: Profil, erfahrung: Erfahrung, projekte: Projekte, ausbildung: Ausbildung, stimmen: Stimmen, skills: Skills, mehr: Mehr, kontakt: Kontakt };

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const liste = (profil.bausteine || []).filter(id => BAUSTEINE[id]);
  return (
    <>
      {!introDone && <YarnIntro onComplete={() => setIntroDone(true)} />}
      <Navigation inhalt={inhalt} bausteine={liste} />
      <main id="top">
        <RoterFaden />
        <Hero inhalt={inhalt} profil={profil} erstesZiel={liste[0]} />
        {liste.map((id, i) => {
          const Baustein = BAUSTEINE[id];
          return <Baustein key={id} nummer={i + 1} inhalt={inhalt} profil={profil} betont={profil.betonen?.includes(id)} />;
        })}
      </main>
      <footer className="fussband">
        <p>{inhalt.fussband}</p>
        <span className="fussband__name">{inhalt.person.name}</span>
      </footer>
    </>
  );
}
