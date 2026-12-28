import { useEffect, useRef } from 'react';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

// Mensch: Zitat, Interessen und eine Galerie aus dem Leben neben dem Lebenslauf.
// Videos laufen stumm und nur, solange sie zu sehen sind.
export default function Mehr({ nummer, inhalt, betont }) {
  const m = inhalt.mehr;
  return (
    <Abschnitt id="mehr" nummer={nummer} kopf={m.kopf} betont={betont}>
      <Einblenden>
        <blockquote className="mehr__zitat">«{m.zitat}»</blockquote>
      </Einblenden>
      <Einblenden delay={0.1}>
        <ul className="chips">
          {m.interessen.map(i => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p className="mehr__inspiration">{m.inspiration}</p>
      </Einblenden>
      {m.galerie?.length > 0 && (
        <div className="galerie">
          {m.galerie.map((g, i) => (
            <figure key={g.src} className={`galerie__stueck galerie__stueck--${g.typ}`} style={{ '--i': i % 4 }}>
              {g.typ === 'video' ? <Clip {...g} /> : <img src={g.src} width={g.masse?.[0]} height={g.masse?.[1]} alt={g.text} loading="lazy" decoding="async" />}
              <figcaption>{g.text}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </Abschnitt>
  );
}

function Clip({ src, poster, text }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={text} />;
}
