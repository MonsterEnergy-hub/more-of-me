import { lazy, Suspense } from 'react';
import SplitText from '../reactbits/SplitText.jsx';
import RotatingText from '../reactbits/RotatingText.jsx';
import Wollknaeuel from '../kacheln/Wollknaeuel.jsx';

// Nur im Theme «Bold Dark» gebraucht: separat geladen, damit Quiet Editorial schlank bleibt
const TextPressure = lazy(() => import('../reactbits/TextPressure.jsx'));
const ScrollVelocity = lazy(() => import('../reactbits/ScrollVelocity.jsx'));

export default function Hero({ inhalt, profil, erstesZiel }) {
  return profil.theme === 'bold' ? (
    <HeroBold inhalt={inhalt} profil={profil} erstesZiel={erstesZiel} />
  ) : (
    <HeroQuiet inhalt={inhalt} profil={profil} erstesZiel={erstesZiel} />
  );
}

function Label({ inhalt, profil }) {
  return (
    <p className="label hero__label">
      {inhalt.hero.label}
      {profil.firma ? ` · ${profil.firma}` : ''}
    </p>
  );
}

function Foto({ inhalt, profil }) {
  if (profil.hero.fotoZeigen === false) return null;
  return (
    <figure className="hero__foto">
      {profil.hero.foto ? (
        <img src={profil.hero.foto} alt={`Porträt von ${inhalt.person.name}`} />
      ) : (
        <div className="hero__platzhalter" aria-hidden="true">
          <span>A</span>
          <span>M</span>
          <small>Foto folgt</small>
        </div>
      )}
    </figure>
  );
}

function Name({ inhalt }) {
  const [vor, ...rest] = inhalt.person.name.split(' ');
  return (
    <h1 className="hero__name" aria-label={inhalt.person.name}>
      <SplitText text={vor} tag="span" effect="rise" delay={45} duration={1.1} trigger="load" className="hero__vor" />{' '}
      <SplitText text={rest.join(' ')} tag="span" effect="rise" delay={55} duration={1.1} trigger="load" className="hero__nach" />
    </h1>
  );
}

function Text({ inhalt, erstesZiel, gewickelt }) {
  const h = inhalt.hero;
  return (
    <>
      {h.fuer && <p className="hero__fuer">{h.fuer}</p>}
      <p className="hero__rollen">
        <RotatingText texts={h.rollen} effect="blur" splitBy="words" staggerDuration={0.04} rotationInterval={2800} mainClassName="hero__rolle" />
      </p>
      <p className="hero__nutzen">{h.nutzen}</p>
      <p className="hero__verfuegbar">
        <span className="punkt" aria-hidden="true" />
        {h.verfuegbar}
      </p>
      {erstesZiel && (
        <a className="hero__weiter hero__weiter--wolle" href={`#${erstesZiel}`} aria-label="Folge dem roten Faden">
          <svg className="hero__wollknaeuel" width="120" height="120" viewBox="0 0 120 120" style={{ display: "block", width: "220px", height: "220px", flex: "0 0 220px", overflow: "visible" }} role="img" aria-labelledby="wollknaeuel-titel">
            <title id="wollknaeuel-titel">Folge dem roten Faden</title>
            <defs>
              <path id="wolltext-bogen" d="M 4 73 A 56 56 0 0 1 116 73" />
              <clipPath id="wollknaeuel-clip"><circle cx="60" cy="65" r="37" /></clipPath>
            </defs>
            {gewickelt ? (
              <Wollknaeuel x={60} y={65} r={37} />
            ) : (
              <>
                <circle cx="60" cy="65" r="37" fill="var(--akzent)" />
                <g clipPath="url(#wollknaeuel-clip)" fill="none" strokeLinecap="round">
                  <path d="M20 52 C38 28 77 29 101 54 M18 63 C42 39 78 42 103 67 M20 77 C42 55 77 57 100 83 M30 96 C48 72 73 73 91 98" stroke="rgba(35,0,5,.48)" strokeWidth="5" />
                  <path d="M27 42 C48 61 71 24 96 46 M21 72 C47 91 72 45 101 72 M36 101 C52 79 76 91 89 62" stroke="rgba(255,190,190,.55)" strokeWidth="3.2" />
                  <path d="M47 24 C35 50 53 83 76 104 M74 27 C58 51 80 78 69 105" stroke="rgba(65,0,10,.38)" strokeWidth="3.5" />
                </g>
              </>
            )}
            <text fill="#171412" fontSize="8.4" fontWeight="800" letterSpacing=".2">
              <textPath href="#wolltext-bogen" startOffset="50%" textAnchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs">Folge dem Roten Faden</textPath>
            </text>
            {!gewickelt && <circle cx="60" cy="65" r="37" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="1" />}
          </svg>
          <span className="hero__faden-start" data-faden aria-hidden="true" />
        </a>
      )}
    </>
  );
}

function HeroQuiet({ inhalt, profil, erstesZiel }) {
  return (
    <header className="hero hero--quiet">
      <Label inhalt={inhalt} profil={profil} />
      <Foto inhalt={inhalt} profil={profil} />
      <Name inhalt={inhalt} />
      <Text inhalt={inhalt} erstesZiel={erstesZiel} gewickelt={profil.ansicht === 'karte'} />
    </header>
  );
}

function HeroBold({ inhalt, profil, erstesZiel }) {
  const video = profil.hero.video;
  return (
    <header className="hero hero--bold">
      {video && profil.hero.fotoZeigen !== false && (
        <video className="hero__video" src={video} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <div className="hero__inner">
        {profil.firma && <Label inhalt={inhalt} profil={profil} />}
        <Suspense fallback={<div className="hero__pressure" />}>
          <div className="hero__pressure" aria-hidden="true">
            <TextPressure text="MORE OF ME" fontFamily="Roboto Flex Variable" fontUrl="" textColor="currentColor" minFontSize={48} italic={false} />
          </div>
        </Suspense>
        <Name inhalt={inhalt} />
        <Text inhalt={inhalt} erstesZiel={erstesZiel} />
      </div>
      <div className="hero__band" aria-hidden="true">
        <Suspense fallback={null}>
          <ScrollVelocity texts={[inhalt.hero.rollen.join('  ·  ') + '  ·  ']} velocity={40} className="hero__band-text" />
        </Suspense>
      </div>
    </header>
  );
}
