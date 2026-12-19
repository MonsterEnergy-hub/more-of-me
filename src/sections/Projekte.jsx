import { useEffect, useState } from 'react';
import ScrollStack, { ScrollStackItem } from '../reactbits/ScrollStack.jsx';
import { Abschnitt, Einblenden } from './Abschnitt.jsx';

export default function Projekte({ nummer, inhalt, betont }) {
  const p = inhalt.projekte;
  const schmal = useSchmal();
  const liste = (p.auswahl || p.liste.map(x => x.id)).map(id => p.liste.find(x => x.id === id)).filter(Boolean);
  return (
    <Abschnitt id="projekte" nummer={nummer} titel={p.nummerTitel} betont={betont}>
      {schmal ? (
        <div className="projekte projekte--liste">
          {liste.map((x, i) => (
            <Einblenden key={x.id} className="scroll-stack-card projekt">
              <Karte x={x} i={i} />
            </Einblenden>
          ))}
        </div>
      ) : (
      <ScrollStack useWindowScroll smoothScroll={false} itemDistance={60} itemStackDistance={22} stackPosition="12%" baseScale={0.9} itemScale={0.025} dimAmount={0.05} holdDistance={80} className="projekte">
        {liste.map((x, i) => (
          <ScrollStackItem key={x.id} itemClassName="projekt">
            <Karte x={x} i={i} />
          </ScrollStackItem>
        ))}
      </ScrollStack>
      )}
      {p.fussnote && (
        <Einblenden>
          <p className="fussnote">{p.fussnote}</p>
        </Einblenden>
      )}
    </Abschnitt>
  );
}

// Auf dem Handy sind die Karten höher als der Bildschirm: dort als einfache Liste statt Stapel
function useSchmal() {
  const q = '(max-width: 760px)';
  const [schmal, setSchmal] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setSchmal(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return schmal;
}

function Karte({ x, i }) {
  return (
    <>
    <div className="projekt__kopf">
      <span className="projekt__nr">{String(i + 1).padStart(2, '0')}</span>
      <span className="label">{x.art}</span>
    </div>
    <h3 className="projekt__titel">{x.titel}</h3>
    <p className="projekt__unter">{x.untertitel}</p>
    <p className="projekt__text">{x.text}</p>
    <dl className="projekt__fall">
        {x.fall.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
