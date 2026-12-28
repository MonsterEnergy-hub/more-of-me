import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Hero from '../sections/Hero.jsx';
import Lesen, { Knaeuel } from './Lesen.jsx';
import Motiv from './Motiv.jsx';
import { fadenBauen, klemmen, lagen, mischen, weich } from './karte.js';

const NAH = 2.4; // Zoom, mit dem die Kamera dem Faden beim Scrollen anfangs folgt

const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const istHoch = () => innerWidth < 760 && innerHeight > innerWidth;
// Wenig Platz in den Kacheln: kurze Texte
const istKnapp = () => istHoch() || innerHeight < 740;
const ausHash = orte => {
  const id = location.hash.slice(1);
  return orte.includes(id) ? id : null;
};

// Eine Reise am roten Faden: Startbildschirm, beim Scrollen folgt die Kamera dem Faden und zoomt heraus,
// bis alle Bereiche als Karte sichtbar sind. Ein Klick zoomt durch das kleine Fenster der Kachel in die grosse Seite.
// `children` sind die grossen Bereiche (gleiche Bausteine wie in der Scroll-Ansicht).
export default function FadenKarte({ inhalt, profil, bausteine, children }) {
  const schluss = inhalt.kontakt?.schluss;
  // Orte auf der Karte: alle Bereiche und zuletzt die Endstation (der Schluss von «Kontakt», #ende)
  const orte = useMemo(
    () => (schluss && bausteine.at(-1) === 'kontakt' ? [...bausteine, 'ende'] : bausteine),
    [bausteine, schluss],
  );
  const [hoch, setHoch] = useState(istHoch);
  const [knapp, setKnapp] = useState(istKnapp);
  const [offen, setOffen] = useState(() => ausHash(orte));
  const [sprung, setSprung] = useState(() => ({ id: offen }));
  const strecke = useRef(null);
  const welt = useRef(null);
  const faden = useRef(null);
  const spitze = useRef(null);
  // Veränderliches für die Animation, bewusst ausserhalb des React-Zustands
  const z = useRef({ kamera: { x: 0, y: 0, s: 1 }, geo: null, w: 0, h: 0, ist: null, offen, fahrt: null });

  const kameraSetzen = () => {
    const { kamera: k, w, h } = z.current;
    welt.current.style.transform = `translate(${w / 2 - k.x * k.s}px, ${h / 2 - k.y * k.s}px) scale(${k.s})`;
  };

  const fadenSetzen = l => {
    const { geo } = z.current;
    faden.current.style.strokeDashoffset = geo.gesamt - l;
    const p = faden.current.getPointAtLength(l);
    spitze.current.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${l * 1.2}deg)`;
    [...welt.current.querySelectorAll('.ort')].forEach((el, i) => el.classList.toggle('ort--da', l >= geo.halte[i] - 40));
    return p;
  };

  // Kamera und Faden für den Scrollstand. an: 0–1, während die Karte ins Bild kommt; p: 0–1 auf der Strecke danach
  const scrollstand = useCallback((an, p) => {
    const { w, h, geo } = z.current;
    const bisMitte = geo.bisMitte;
    const l = p > 0 ? mischen(bisMitte, geo.gesamt, klemmen(p / 0.82)) : bisMitte * an;
    const pt = fadenSetzen(l);
    const folgen = weich(p / 0.14);
    const raus = weich((p - 0.12) / 0.8);
    welt.current.classList.toggle('welt--ganz', p > 0.8);
    return {
      x: mischen(mischen(w / 2, pt.x, folgen), w / 2, raus),
      y: mischen(mischen(h / 2 / NAH, pt.y, folgen), h / 2, raus),
      s: mischen(NAH, 1, raus),
    };
  }, []);

  const messen = () => {
    const r = strecke.current.getBoundingClientRect();
    const h = z.current.h;
    return { an: klemmen(1 - r.top / h), p: klemmen(-r.top / Math.max(1, r.height - h)) };
  };

  // Kamera, bei der das kleine Fenster der Kachel den Bildschirm füllt
  const zielKamera = id => {
    const { w, h, geo } = z.current;
    const [mx, my] = geo.punkte[orte.indexOf(id)];
    const kachel = document.getElementById(`ort-${id}`);
    const f = kachel.querySelector('.ort__fenster');
    const gross = f?.offsetHeight > 0;
    const [b, hoehe] = gross ? [f.offsetWidth, f.offsetHeight] : [kachel.offsetWidth, kachel.offsetHeight];
    // offset-Werte statt getBoundingClientRect: unabhängig vom Zoom und vom Schütteln
    return {
      x: gross ? mx - kachel.offsetWidth / 2 + f.offsetLeft + b / 2 : mx,
      y: gross ? my - kachel.offsetHeight / 2 + f.offsetTop + hoehe / 2 : my,
      s: Math.min(7, Math.max(w / b, h / hoehe)),
    };
  };

  // Geometrie bei jeder Grössenänderung neu
  useLayoutEffect(() => {
    const layout = () => {
      const s = z.current;
      s.w = welt.current.offsetWidth;
      s.h = welt.current.offsetHeight;
      setHoch(istHoch());
      setKnapp(istKnapp());
      s.geo = fadenBauen(s.w, s.h, orte.length, istHoch());
      faden.current.setAttribute('d', s.geo.d);
      s.geo.gesamt = faden.current.getTotalLength();
      faden.current.style.strokeDasharray = s.geo.gesamt;
      // Fadenlänge, bis zu der die Spitze nahe der Bildmitte bleibt, wenn die Karte ganz ins Bild gekommen ist
      let l = 0;
      for (; l < s.geo.halte[0]; l += 4) {
        const p = faden.current.getPointAtLength(l);
        if (p.y > (s.h * 0.55) / NAH || Math.abs(p.x - s.w / 2) > (s.w * 0.25) / NAH) break;
      }
      s.geo.bisMitte = l;
      s.ist = null;
      if (s.offen) {
        fadenSetzen(s.geo.gesamt);
        s.kamera = { x: s.w / 2, y: s.h / 2, s: 1 };
        kameraSetzen();
      } else dispatchEvent(new Event('scroll'));
    };
    const ro = new ResizeObserver(layout);
    ro.observe(welt.current);
    layout();
    return () => ro.disconnect();
  }, [orte]);

  // Scrollen: weich nachziehen, damit auch grobe Mausräder ruhig wirken
  useEffect(() => {
    let raf = 0;
    const schritt = () => {
      raf = 0;
      const s = z.current;
      if (s.offen || s.fahrt) return;
      const { an, p } = ruhig() ? { an: 1, p: 1 } : messen();
      const soll = an + p; // ein Wert für beide Phasen: 0–1 Anfahrt, 1–2 Strecke
      if (s.ist === null) s.ist = soll;
      s.ist = Math.abs(soll - s.ist) < 0.0008 ? soll : s.ist + (soll - s.ist) * 0.14;
      s.kamera = scrollstand(klemmen(s.ist), klemmen(s.ist - 1));
      kameraSetzen();
      document.documentElement.style.setProperty('--zug', klemmen(0.25 + s.ist * 2));
      if (s.ist !== soll) raf = requestAnimationFrame(schritt);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(schritt); };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [scrollstand]);

  const zurKarte = () => {
    const r = strecke.current.getBoundingClientRect();
    scrollTo({ top: scrollY + r.bottom - innerHeight, behavior: 'instant' });
  };

  // Fahrt der Kamera: durch das Fenster einer Kachel hinein oder wieder heraus
  const fahren = useCallback(ziel => {
    const s = z.current;
    if (s.fahrt || ziel === s.offen) return;
    if (ziel && s.offen) {
      setSprung({ id: ziel }); // schon in der grossen Seite: nur dorthin springen
      return;
    }
    if (!ziel) {
      zuletzt.current = s.offen;
      s.offen = null;
      setOffen(null); // weiter im Layout-Effekt unten, sobald die grosse Seite weg ist
      return;
    }
    s.offen = ziel;
    fadenSetzen(s.geo.gesamt);
    welt.current.classList.add('welt--ganz');
    const zeigen = () => { s.fahrt = null; setSprung({ id: ziel }); setOffen(ziel); };
    if (ruhig()) {
      zeigen();
      return;
    }
    s.fahrt = gsap.timeline()
      .to(s.kamera, { ...zielKamera(ziel), duration: 1.05, ease: 'power3.inOut', onUpdate: kameraSetzen })
      .call(zeigen, null, 0.74);
  }, []);

  const herauszoomen = () => {
    const s = z.current;
    s.fahrt = gsap.to(s.kamera, { x: s.w / 2, y: s.h / 2, s: 1, duration: 1, ease: 'power3.inOut', onUpdate: kameraSetzen, onComplete: () => { s.fahrt = null; } });
  };

  // Heraus: Die Karte steht nahe an der Kachel des zuletzt gelesenen Bereichs und zoomt zurück
  const zuletzt = useRef(null);
  useLayoutEffect(() => {
    if (offen || !zuletzt.current) return;
    const s = z.current;
    const id = zuletzt.current;
    zuletzt.current = null;
    zurKarte();
    s.ist = 2;
    fadenSetzen(s.geo.gesamt);
    s.kamera = { x: s.w / 2, y: s.h / 2, s: 1 };
    kameraSetzen();
    document.getElementById(`ort-${id}`).focus({ preventScroll: true });
    if (ruhig()) return;
    Object.assign(s.kamera, zielKamera(id));
    kameraSetzen();
    herauszoomen();
  }, [offen]);

  // Der offene Bereich steht im Link (#projekte): direkt verschickbar, und «Zurück» im Browser zoomt heraus
  const oeffnen = id => {
    if (z.current.fahrt) return;
    history.pushState(null, '', `#${id}`);
    fahren(id);
  };
  const zurueck = useCallback(() => {
    if (z.current.fahrt) return;
    history.replaceState(null, '', '#karte');
    fahren(null);
  }, [fahren]);
  const onBereich = useCallback(id => {
    if (!z.current.offen || z.current.offen === id) return;
    z.current.offen = id;
    history.replaceState(null, '', `#${id}`);
  }, []);
  useEffect(() => {
    history.scrollRestoration = 'manual';
    const onWechsel = () => {
      const s = z.current;
      const ziel = ausHash(orte);
      // Mitten in einer Fahrt (die grosse Seite ist dann noch nicht da): von hier aus umkehren
      if (s.fahrt) {
        s.fahrt.kill();
        s.fahrt = null;
        s.offen = null;
        if (!ziel) herauszoomen();
      }
      fahren(ziel);
    };
    addEventListener('popstate', onWechsel);
    return () => removeEventListener('popstate', onWechsel);
  }, [orte, fahren]);

  const k = inhalt.kacheln;

  return (
    <>
      <main className={`reise ${offen ? 'reise--dahinter' : ''}`} inert={Boolean(offen)}>
        <Hero inhalt={inhalt} profil={profil} erstesZiel="karte" />
        <section ref={strecke} className="strecke" aria-label="Übersicht">
          <div className="strecke__bild">
            <div ref={welt} className="welt">
              <svg className="welt__faden" aria-hidden="true"><path ref={faden} /></svg>
              <div ref={spitze} className="welt__spitze" aria-hidden="true"><Knaeuel /></div>
              <div className="welt__kopf">
                <h2>{k.titel}</h2>
                <p>{k.einladung}</p>
              </div>
              <ol className="welt__orte">
                {orte.map((id, n) => {
                  const [x, y, breite, hoehe] = lagen(hoch)[n];
                  const lage = { left: `${x}%`, top: `${y}%`, '--b': `${breite}%`, '--h': `${hoehe}svh` };
                  if (id === 'ende') {
                    return (
                      <li key={id} className="ort ort--ende" style={lage}>
                        <button type="button" id="ort-ende" onClick={() => oeffnen(id)}>
                          <span className="ort__schluss">
                            <span className="ort__marke">{schluss.label}</span>
                            <span className="ort__titel">{schluss.satz}</span>
                          </span>
                          {schluss.hoehepunkte?.map(([zahl, text]) => (
                            <span key={text} className="ort__zahl"><strong>{zahl}</strong> {text}</span>
                          ))}
                        </button>
                      </li>
                    );
                  }
                  return (
                    <li key={id} className="ort" style={lage}>
                      <button type="button" id={`ort-${id}`} onClick={() => oeffnen(id)}>
                        <span className="ort__nr">{String(n + 1).padStart(2, '0')}</span>
                        <span className="ort__titel">{inhalt[id].kopf.nav}</span>
                        <span className="ort__text">{knapp ? k.kurz[id] : k.texte[id]}</span>
                        <span className="ort__fenster" aria-hidden="true">
                          <Motiv id={id} inhalt={inhalt} />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <span id="karte" className="strecke__ziel" />
        </section>
      </main>
      {offen && (
        <Lesen inhalt={inhalt} bausteine={bausteine} orte={orte} start={offen} sprung={sprung} onBereich={onBereich} onZurueck={zurueck}>
          {children}
        </Lesen>
      )}
    </>
  );
}
