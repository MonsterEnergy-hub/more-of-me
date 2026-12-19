import { useEffect, useState } from 'react';

// Ruhige Leiste, erscheint erst nach dem Hero: Name, Sprungmarken, Lesefortschritt
export default function Navigation({ inhalt, bausteine }) {
  const [sichtbar, setSichtbar] = useState(false);
  const [fortschritt, setFortschritt] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      setSichtbar(scrollY > innerHeight * 0.7);
      setFortschritt(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <nav className={`nav ${sichtbar ? 'nav--sichtbar' : ''}`} aria-label="Abschnitte">
      <a className="nav__name" href="#top">{inhalt.person.name}</a>
      <ul className="nav__links">
        {bausteine.map(id => (
          <li key={id}><a href={`#${id}`}>{inhalt[id].nummerTitel[0]}</a></li>
        ))}
      </ul>
      <span className="nav__fortschritt" style={{ transform: `scaleX(${fortschritt})` }} aria-hidden="true" />
    </nav>
  );
}
