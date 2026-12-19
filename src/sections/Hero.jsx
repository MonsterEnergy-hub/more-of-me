import SplitText from '../reactbits/SplitText.jsx';
import RotatingText from '../reactbits/RotatingText.jsx';
import TextPressure from '../reactbits/TextPressure.jsx';
import ScrollVelocity from '../reactbits/ScrollVelocity.jsx';

export default function Hero({ inhalt, profil }) {
  return profil.theme === 'bold' ? <HeroBold inhalt={inhalt} profil={profil} /> : <HeroQuiet inhalt={inhalt} profil={profil} />;
}

function Label({ inhalt, profil }) {
  return (
    <p className="label">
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

function Rollen({ inhalt }) {
  return (
    <p className="hero__rollen">
      <span>{inhalt.hero.intro}</span>{' '}
      <RotatingText
        texts={inhalt.hero.rollen}
        effect="blur"
        splitBy="words"
        staggerDuration={0.04}
        rotationInterval={2800}
        mainClassName="hero__rolle"
      />
    </p>
  );
}

function HeroQuiet({ inhalt, profil }) {
  return (
    <header className="hero hero--quiet">
      <Label inhalt={inhalt} profil={profil} />
      <Foto inhalt={inhalt} profil={profil} />
      <h1 className="hero__titel" aria-label={inhalt.hero.titel}>
        <SplitText text="More of" tag="span" effect="rise" delay={45} duration={1.1} trigger="load" className="hero__titel-a" />{' '}
        <SplitText text="me." tag="span" effect="rise" delay={60} duration={1.1} trigger="load" className="hero__titel-b" />
      </h1>
      {inhalt.hero.fuer && <p className="hero__fuer">{inhalt.hero.fuer}</p>}
      <Rollen inhalt={inhalt} />
      <p className="hero__unterzeile">{inhalt.hero.unterzeile}</p>
    </header>
  );
}

function HeroBold({ inhalt, profil }) {
  const video = profil.hero.video;
  return (
    <header className="hero hero--bold">
      {video && profil.hero.fotoZeigen !== false && (
        <video className="hero__video" src={video} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <div className="hero__inner">
        <Label inhalt={inhalt} profil={profil} />
        <div className="hero__pressure">
          <TextPressure text="MORE OF ME" fontFamily="Roboto Flex Variable" fontUrl="" textColor="currentColor" minFontSize={48} italic={false} />
        </div>
        {inhalt.hero.fuer && <p className="hero__fuer">{inhalt.hero.fuer}</p>}
        <Rollen inhalt={inhalt} />
        <p className="hero__unterzeile">{inhalt.hero.unterzeile}</p>
      </div>
      <div className="hero__band" aria-hidden="true">
        <ScrollVelocity texts={[inhalt.hero.rollen.join('  ·  ') + '  ·  ']} velocity={40} className="hero__band-text" />
      </div>
    </header>
  );
}
