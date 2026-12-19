import { useEffect, useState } from 'react';

// Ruhige Leiste, erscheint erst nach dem Hero: Name und Sprungmarken. Den Fortschritt zeigt das Wollknäuel.
export default function Navigation({ inhalt, bausteine }) {
  const [sichtbar, setSichtbar] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setSichtbar(scrollY > innerHeight * 0.7);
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
          <li key={id}><a href={`#${id}`}>{inhalt[id].kopf.nav}</a></li>
        ))}
      </ul>
    </nav>
  );
}
