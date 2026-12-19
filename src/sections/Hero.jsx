import { lazy, Suspense } from 'react';
import SplitText from '../reactbits/SplitText.jsx';
import RotatingText from '../reactbits/RotatingText.jsx';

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

function Text({ inhalt, erstesZiel }) {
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
        <a className="hero__weiter" href={`#${erstesZiel}`}>
          {h.weiter} <span aria-hidden="true">↓</span>
          <span className="knoten knoten--start" data-faden aria-hidden="true" />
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
      <Text inhalt={inhalt} erstesZiel={erstesZiel} />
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
