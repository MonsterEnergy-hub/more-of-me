import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Hero from '../sections/Hero.jsx';
import Lesen, { Knaeuel } from './Lesen.jsx';
import Motiv from './Motiv.jsx';
import { fadenBauen, klemmen, lagen, mischen, weich } from './karte.js';

const NAH = 2.4; // Zoom, bei dem die Karte beim Scrollen beginnt

const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const istHoch = () => innerWidth < 760 && innerHeight > innerWidth;
// Wenig Platz in den Kacheln: kurze Texte
const istKnapp = () => istHoch() || innerHeight < 740;
const ausHash = orte => {
  const id = location.hash.slice(1);
  return orte.includes(id) ? id : null;
};

// Eine Reise am roten Faden: Beim ersten Scrollen zoomt die Kamera heraus, bis alle Bereiche als Karte sichtbar sind.
// Ein Klick schickt den Faden zur gewählten Kachel, dann geht es durch ihr kleines Fenster in die grosse Seite.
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
  const spur = useRef(null); // blasser Weg, dem der Faden folgen kann
  const spitze = useRef(null);
  // Veränderliches für die Animation, bewusst ausserhalb des React-Zustands
  const z = useRef({ kamera: { x: 0, y: 0, s: 1 }, geo: null, w: 0, h: 0, ist: null, offen, fahrt: null, ort: offen, faden: 0 });

  const kameraSetzen = () => {
    const { kamera: k, w, h } = z.current;
    welt.current.style.transform = `translate(${w / 2 - k.x * k.s}px, ${h / 2 - k.y * k.s}px) scale(${k.s})`;
  };

  const fadenSetzen = l => {
    const { geo } = z.current;
    faden.current.style.strokeDashoffset = geo.gesamt - l;
    const p = faden.current.getPointAtLength(l);
    spitze.current.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${l * 1.2}deg) scale(${klemmen((l - 4) / 12)})`; // am oberen Rand wäre es angeschnitten
  };

  // Fadenlänge bis zu einem Ort; ohne Ort liegt das Knäuel wartend oben auf der Karte
  const laengeBis = id => (id ? z.current.geo.halte[orte.indexOf(id)] : z.current.geo.warten);

  const kachelnZeigen = an => {
    [...welt.current.querySelectorAll('.ort')].forEach((el, i) => el.classList.toggle('ort--da', an > 0.34 + i * 0.05));
    welt.current.classList.toggle('welt--ganz', an > 0.8);
  };

  // Kamera und Faden für den Scrollstand 0–1: Während die Karte ins Bild kommt, zoomt sie schon heraus.
  // Die Oberkante bleibt dabei stehen, dort schliesst der Strang vom Startbildschirm an.
  const scrollstand = an => {
    const s = z.current;
    fadenSetzen(s.faden * weich((an - 0.13) / 0.82));
    kachelnZeigen(an);
    const zoom = mischen(NAH, 1, weich(an));
    document.documentElement.style.setProperty('--strang', `${2.5 * zoom}px`);
    s.kamera = { x: s.w / 2, y: s.h / 2 / zoom, s: zoom };
    kameraSetzen();
  };

  const messen = () => klemmen(1 - strecke.current.getBoundingClientRect().top / z.current.h);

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
      spur.current.setAttribute('d', s.geo.d);
      s.geo.gesamt = faden.current.getTotalLength();
      faden.current.style.strokeDasharray = s.geo.gesamt;
      s.geo.warten = s.geo.halte[0] * 0.58;
      s.faden = laengeBis(s.ort);
      s.ist = null;
      if (s.offen) {
        scrollstand(1);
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
      const soll = ruhig() ? 1 : messen();
      if (s.ist === null) s.ist = soll;
      s.ist = Math.abs(soll - s.ist) < 0.0008 ? soll : s.ist + (soll - s.ist) * 0.14;
      scrollstand(s.ist);
      document.documentElement.style.setProperty('--zug', klemmen(0.25 + s.ist * 5.5));
      if (s.ist !== soll) raf = requestAnimationFrame(schritt);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(schritt); };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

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
    s.ort = ziel;
    kachelnZeigen(1);
    const zeigen = () => { s.fahrt = null; setSprung({ id: ziel }); setOffen(ziel); };
    const l = laengeBis(ziel);
    if (ruhig()) {
      s.faden = l;
      fadenSetzen(l);
      zeigen();
      return;
    }
    // Erst wandert der Faden zur Kachel (weiter weg dauert etwas länger), sie leuchtet auf, dann hinein
    const weg = Math.abs(l - s.faden);
    const dauer = weg < 1 ? 0 : 0.4 + 0.75 * (weg / s.geo.gesamt);
    const kachel = document.getElementById(`ort-${ziel}`);
    const hinein = dauer && dauer + 0.12;
    s.fahrt = gsap.timeline()
      .to(s, { faden: l, duration: dauer, ease: 'power2.inOut', onUpdate: () => fadenSetzen(s.faden) }, 0)
      .to(s.kamera, { x: s.w / 2, y: s.h / 2, s: 1, duration: Math.min(0.4, dauer), onUpdate: kameraSetzen }, 0)
      .call(() => kachel.classList.add('ort--ziel'), null, Math.max(0, dauer - 0.2))
      .to(s.kamera, { ...zielKamera(ziel), duration: 1.05, ease: 'power3.inOut', onUpdate: kameraSetzen }, hinein)
      .call(zeigen, null, hinein + 0.74);
  }, []);

  const herauszoomen = () => {
    const s = z.current;
    // Der Schwung vom Mausrad soll die Karte nicht wegziehen, solange die Kamera noch herausfährt
    const y = scrollY;
    const halten = e => { if (s.fahrt) e.preventDefault(); };
    addEventListener('wheel', halten, { passive: false });
    const fertig = () => { removeEventListener('wheel', halten); };
    s.fahrt = gsap.to(s.kamera, {
      x: s.w / 2, y: s.h / 2, s: 1, duration: 1, ease: 'power3.inOut',
      onUpdate: () => {
        kameraSetzen();
        if (Math.abs(scrollY - y) > 1) scrollTo({ top: y, behavior: 'instant' });
      },
      onComplete: () => {
        s.fahrt = null;
        fertig();
        if (s.zumStart) scrollTo({ top: 0, behavior: 'smooth' });
        s.zumStart = false;
      },
      onInterrupt: fertig,
    });
  };

  // Heraus: Die Karte steht nahe an der Kachel des zuletzt gelesenen Bereichs und zoomt zurück
  const zuletzt = useRef(null);
  useLayoutEffect(() => {
    if (offen || !zuletzt.current) return;
    const s = z.current;
    const id = zuletzt.current;
    zuletzt.current = null;
    zurKarte();
    s.ist = 1;
    s.ort = id; // wer in der grossen Seite weitergelesen hat, findet den Faden beim zuletzt gelesenen Bereich
    s.faden = laengeBis(id);
    scrollstand(1);
    welt.current.querySelectorAll('.ort--ziel').forEach(el => el.classList.remove('ort--ziel'));
    document.getElementById(`ort-${id}`).focus({ preventScroll: true });
    if (ruhig()) {
      if (s.zumStart) scrollTo({ top: 0, behavior: 'instant' });
      s.zumStart = false;
      return;
    }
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
  // «Zum Start»: erst heraus auf die Karte, dann hinauf zum Startbildschirm
  const zumStart = useCallback(() => {
    if (z.current.fahrt) return;
    z.current.zumStart = true;
    zurueck();
  }, [zurueck]);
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
        welt.current.querySelectorAll('.ort--ziel').forEach(el => el.classList.remove('ort--ziel'));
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
              <svg className="welt__faden" aria-hidden="true">
                <path ref={spur} className="welt__spur" />
                <path ref={faden} />
              </svg>
              <div ref={spitze} className="welt__spitze" aria-hidden="true"><Knaeuel /></div>
              <div className="welt__kopf">
                <h2>{k.titel}</h2>
                <p>{hoch ? k.einladungKurz : k.einladung}</p>
              </div>
              <ol className="welt__orte">
                {orte.map((id, n) => {
                  const [x, y, breite, hoehe] = lagen(hoch)[n];
                  const lage = { left: `${x}%`, top: `${y}%`, '--b': `${breite}%`, '--h': `${hoehe}svh` };
                  if (id === 'ende') {
                    return (
                      <li key={id} className="ort ort--ende" style={lage}>
                        <button type="button" id="ort-ende" onClick={() => oeffnen(id)}>
                          <span className="ort__marke">{schluss.label}</span>
                          <span className="ort__titel">{schluss.satz}</span>
                          {schluss.hoehepunkte && (
                            <span className="ort__worte">
                              {schluss.titel && <span>{schluss.titel}</span>}
                              {schluss.hoehepunkte.map(([wort, text]) => (
                                <span key={wort}><strong>{wort}</strong> {text}</span>
                              ))}
                            </span>
                          )}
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
        <Lesen inhalt={inhalt} bausteine={bausteine} orte={orte} start={offen} sprung={sprung} onBereich={onBereich} onZurueck={zurueck} onStart={zumStart}>
          {children}
        </Lesen>
      )}
    </>
  );
}
