import { useEffect, useState } from 'react';
import RotatingText from '../reactbits/RotatingText.jsx';
import Kachelgitter from './Kachelgitter.jsx';
import { INHALTE } from './inhalte.jsx';

const ausHash = bausteine => {
  const id = decodeURIComponent(location.hash.slice(1));
  return bausteine.includes(id) ? id : null;
};

// Startseite als Übersicht: kompakter Kopf und darunter alle Bausteine als Kacheln, ohne langes Scrollen.
// Die offene Kachel steht im Link (#projekte), so lässt sich ein Baustein direkt verschicken.
export default function KachelAnsicht({ inhalt, profil, bausteine }) {
  const [offen, setOffen] = useState(() => ausHash(bausteine));

  useEffect(() => {
    const onHash = () => setOffen(ausHash(bausteine));
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, [bausteine]);

  const wechseln = id => {
    setOffen(id);
    history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
  };

  const eintraege = bausteine.map(id => {
    const Inhalt = INHALTE[id];
    return {
      id,
      titel: inhalt[id].kopf.nav,
      text: inhalt.kacheln.texte[id],
      inhalt: () => <Inhalt inhalt={inhalt} />,
    };
  });

  return (
    <div className="uebersicht">
      <Kopf inhalt={inhalt} profil={profil} />
      <main>
        <div className="uebersicht__faden">
          <svg viewBox="0 0 22 22" aria-hidden="true">
            <circle cx="11" cy="11" r="11" fill="var(--akzent)" />
            <path d="M2 8c6-4 12-4 18 0M1 12c7-4 13-4 20 0M3 17c5-3 11-3 16 0M7 1c-2 6-2 14 1 20M14 1c3 6 3 13 1 20" fill="none" stroke="rgb(0 0 0 / 0.35)" strokeWidth="1" />
          </svg>
          <p>{inhalt.kacheln.einladung}</p>
        </div>
        <Kachelgitter eintraege={eintraege} offen={offen} onWechsel={wechseln} />
      </main>
      <footer className="uebersicht__fuss">{inhalt.fussband}</footer>
    </div>
  );
}

function Kopf({ inhalt, profil }) {
  const h = inhalt.hero;
  const [vor, ...rest] = inhalt.person.name.split(' ');
  return (
    <header className="kopf">
      {profil.hero.foto && profil.hero.fotoZeigen !== false && (
        <img className="kopf__foto" src={profil.hero.foto} alt={`Porträt von ${inhalt.person.name}`} />
      )}
      <div className="kopf__name">
        <p className="label">
          {h.label}
          {profil.firma ? ` · ${profil.firma}` : ''}
        </p>
        <h1>
          {vor} <em>{rest.join(' ')}</em>
        </h1>
        <div className="kopf__rolle">
          <RotatingText texts={h.rollen} effect="blur" splitBy="words" staggerDuration={0.04} rotationInterval={2800} />
        </div>
      </div>
      <div className="kopf__text">
        <p>{h.nutzen}</p>
        <p className="kopf__verfuegbar">
          <span className="punkt" aria-hidden="true" />
          {h.verfuegbar}
        </p>
      </div>
    </header>
  );
}
