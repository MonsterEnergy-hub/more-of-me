import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../sections/Hero.jsx';
import Lesen, { Knaeuel } from './Lesen.jsx';
import Motiv from './Motiv.jsx';
import { fadenBauen, klemmen, lagen, mischen, weich } from './karte.js';

const NAH = 2.4; // Zoom, bei dem die Karte beim Scrollen beginnt

const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const istHoch = () => innerWidth < 760 && innerHeight > innerWidth;
// Wenig Platz in den Kacheln: kurze Texte
const istKnapp = () => istHoch() || innerHeight < 740;
// Der offene Bereich steht im Verlauf statt in der Adresse: «Zurück» im Browser zoomt heraus, aber wer die Seite
// neu öffnet oder neu lädt, beginnt immer beim Startbildschirm und nicht im zuletzt gelesenen Bereich.
const adresse = () => location.pathname + location.search;
const merken = (id, neu) => history[neu ? 'pushState' : 'replaceState'](id && { ort: id }, '', adresse());
const ausVerlauf = orte => {
  const id = history.state?.ort;
  return orte.includes(id) ? id : null;
};

// Eine Reise am roten Faden: Beim ersten Scrollen zoomt die Kamera heraus, bis alle Bereiche als Karte sichtbar sind.
// Ein Klick schickt den Faden zur gewählten Kachel, dann wächst die grosse Seite aus deren kleinem Fenster heraus.
// Zurück schrumpft sie, so wie sie gerade gescrollt ist, in das Fenster des zuletzt gelesenen Bereichs.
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
  const [offen, setOffen] = useState(null);
  const [flug, setFlug] = useState(false); // grosse Seite als bewegtes Blatt über der Karte
  const [sprung, setSprung] = useState({ id: null });
  const strecke = useRef(null);
  const welt = useRef(null);
  const faden = useRef(null);
  const spur = useRef(null); // blasser Weg, dem der Faden folgen kann
  const spitze = useRef(null);
  const blatt = useRef(null);
  const seite = useRef(null);
  // Veränderliches für die Animation, bewusst ausserhalb des React-Zustands
  const z = useRef({ kamera: { x: 0, y: 0, s: 1 }, geo: null, w: 0, h: 0, ist: null, offen, fahrt: null, ort: offen, faden: 0, ziel: null, zoom: 0 });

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

  // Endpunkt der Zoomfahrt: Das kleine Fenster der Kachel deckt den ganzen Bildschirm
  const zielZoom = id => {
    const { w, h, geo } = z.current;
    const [mx, my] = geo.punkte[orte.indexOf(id)];
    const kachel = document.getElementById(`ort-${id}`);
    const f = kachel.querySelector('.ort__fenster');
    const klein = f?.offsetHeight > 0;
    // offset-Werte statt getBoundingClientRect: unabhängig vom Zoom und vom Schütteln
    const [b, hoehe] = klein ? [f.offsetWidth, f.offsetHeight] : [kachel.offsetWidth, kachel.offsetHeight];
    const x = klein ? mx - kachel.offsetWidth / 2 + f.offsetLeft + f.clientLeft + b / 2 : mx;
    const y = klein ? my - kachel.offsetHeight / 2 + f.offsetTop + f.clientTop + hoehe / 2 : my;
    return { x, y, s: Math.max(w / b, h / hoehe), motiv: f?.firstElementChild };
  };

  // Stand der Zoomfahrt, 0 = ganze Karte, 1 = grosse Seite. Karte und Blatt bewegen sich als ein Bild:
  // gleichmässiger Zoom um einen festen Punkt, das Blatt liegt dabei immer im Fenster der Kachel.
  const zoomSetzen = u => {
    const { w, h, ziel } = z.current;
    const g = ziel.s ** u;
    const v = (g - 1) / (ziel.s - 1);
    const tx = v * (w / 2 - ziel.x * ziel.s);
    const ty = v * (h / 2 - ziel.y * ziel.s);
    welt.current.style.transform = `translate(${tx}px, ${ty}px) scale(${g})`;
    const p = g / ziel.s;
    const b = blatt.current.style;
    b.transform = `translate(${ziel.x * g + tx - (w / 2) * p}px, ${ziel.y * g + ty - (h / 2) * p}px) scale(${p})`;
    // Ganz klein gehen Blatt und Motiv der Kachel ineinander über
    b.opacity = weich(u / 0.3);
    if (ziel.motiv) ziel.motiv.style.opacity = 1 - weich(u / 0.3);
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
      if (s.ziel) {
        s.ziel = zielZoom(s.ort); // mitten in der Zoomfahrt
        zoomSetzen(s.zoom);
      } else if (s.offen) {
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

  const karteOben = () => scrollY + strecke.current.getBoundingClientRect().bottom - innerHeight;

  // Solange eine Fahrt läuft, bleibt die Seite stehen, auch wenn noch Schwung vom Mausrad kommt
  const fahrtStarten = tl => {
    const halten = e => e.preventDefault();
    addEventListener('wheel', halten, { passive: false });
    addEventListener('touchmove', halten, { passive: false });
    welt.current.classList.add('welt--fahrt');
    let bild = requestAnimationFrame(() => { bild = requestAnimationFrame(() => tl.play()); }); // erst, wenn das Blatt gezeichnet ist
    z.current.fahrt = {
      beenden: () => {
        cancelAnimationFrame(bild);
        tl.kill();
        removeEventListener('wheel', halten);
        removeEventListener('touchmove', halten);
        welt.current.classList.remove('welt--fahrt');
        z.current.fahrt = null;
      },
    };
  };

  // Was auf dem Blatt schon zu sehen ist, steht fertig da, statt während des Zooms erst einzublenden
  const blattFertig = () => {
    for (const st of ScrollTrigger.getAll()) {
      if (!st.vars.once || !blatt.current.contains(st.trigger) || st.trigger.getBoundingClientRect().top > innerHeight) continue;
      st.vars.onEnter?.();
      gsap.getTweensOf(st.trigger).forEach(t => t.parent !== gsap.globalTimeline && t.parent.progress(1));
      st.kill();
    }
  };

  // Aus dem Blatt wird die normale Seite, an derselben Stelle
  const landen = () => {
    const s = z.current;
    s.ziel.motiv?.style.removeProperty('opacity');
    const y = seite.current.scrollTop;
    s.fahrt?.beenden();
    s.ziel = null;
    flushSync(() => setFlug(false));
    blatt.current.removeAttribute('style');
    scrollTo({ top: y, behavior: 'instant' });
    ScrollTrigger.refresh();
  };

  // Das Blatt ist in der Kachel verschwunden: nur noch die Karte
  const aufKarte = () => {
    const s = z.current;
    s.fahrt?.beenden();
    s.ziel?.motiv?.style.removeProperty('opacity');
    s.ziel = null;
    flushSync(() => { setOffen(null); setFlug(false); setSprung({ id: null }); });
    blatt.current.removeAttribute('style');
    scrollTo({ top: karteOben(), behavior: 'instant' });
    s.ist = 1;
    scrollstand(1);
    zielZeigen(null);
    document.getElementById(`ort-${s.ort}`).focus({ preventScroll: true });
    if (s.zumStart) scrollTo({ top: 0, behavior: ruhig() ? 'instant' : 'smooth' });
    s.zumStart = false;
  };

  const zielZeigen = id => welt.current.querySelectorAll('.ort > button').forEach(el => el.classList.toggle('ort--ziel', el.id === `ort-${id}`));

  const herauszoomen = () => {
    const s = z.current;
    zielZeigen(s.ort);
    const oben = karteOben();
    fahrtStarten(gsap.timeline({ paused: true, onComplete: aufKarte }).to(s, {
      zoom: 0,
      duration: 0.35 + 0.8 * s.zoom,
      ease: s.zoom === 1 ? 'power2.inOut' : 'power2.out',
      onUpdate: () => {
        zoomSetzen(s.zoom);
        if (Math.abs(scrollY - oben) > 1) scrollTo({ top: oben, behavior: 'instant' });
      },
    }));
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
      const y = scrollY;
      s.ort = s.offen; // wer in der grossen Seite weitergelesen hat, findet den Faden beim zuletzt gelesenen Bereich
      s.offen = null;
      s.faden = laengeBis(s.ort);
      if (ruhig()) {
        aufKarte();
        return;
      }
      flushSync(() => setFlug(true));
      seite.current.scrollTop = y;
      scrollTo({ top: karteOben(), behavior: 'instant' });
      s.ist = 1;
      scrollstand(1);
      s.ziel = zielZoom(s.ort);
      s.zoom = 1;
      herauszoomen();
      return;
    }
    s.offen = ziel;
    s.ort = ziel;
    kachelnZeigen(1);
    const l = laengeBis(ziel);
    if (ruhig()) {
      s.faden = l;
      fadenSetzen(l);
      setSprung({ id: ziel });
      setOffen(ziel);
      return;
    }
    // Die grosse Seite stellt sich schon jetzt auf den Bereich ein, unsichtbar über der Karte
    flushSync(() => { setSprung({ id: ziel }); setOffen(ziel); setFlug(true); });
    blatt.current.style.opacity = 0;
    blattFertig();
    // Erst wandert der Faden zur Kachel (weiter weg dauert etwas länger), sie leuchtet auf, dann hinein
    const weg = Math.abs(l - s.faden);
    const dauer = weg < 1 ? 0 : 0.4 + 0.75 * (weg / s.geo.gesamt);
    const roll = { y: scrollY };
    const oben = karteOben();
    const richten = Math.abs(oben - roll.y) > 1 || s.kamera.s > 1.001 ? 0.35 : 0;
    const hinein = Math.max(dauer && dauer + 0.12, richten);
    fahrtStarten(gsap.timeline({ paused: true, onComplete: landen })
      .to(s, { faden: l, duration: dauer, ease: 'power2.inOut', onUpdate: () => fadenSetzen(s.faden) }, 0)
      .to(s.kamera, { x: s.w / 2, y: s.h / 2, s: 1, duration: richten, onUpdate: kameraSetzen }, 0)
      .to(roll, { y: oben, duration: richten, onUpdate: () => scrollTo({ top: roll.y, behavior: 'instant' }) }, 0)
      .call(() => zielZeigen(ziel), null, Math.max(0, dauer - 0.2))
      .call(() => { s.ist = 1; s.zoom = 0; s.ziel = zielZoom(ziel); }, null, hinein)
      .to(s, { zoom: 1, duration: 1.15, ease: 'power2.inOut', onUpdate: () => s.ziel && zoomSetzen(s.zoom) }, hinein + 0.01));
  }, []);

  const oeffnen = id => {
    if (z.current.fahrt) return;
    merken(id, true);
    fahren(id);
  };
  const zurueck = useCallback(() => {
    if (z.current.fahrt) return;
    merken(null);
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
    merken(id);
  }, []);
  useEffect(() => {
    history.scrollRestoration = 'manual';
    merken(null);
    const onWechsel = () => {
      const s = z.current;
      const ziel = ausVerlauf(orte);
      // Mitten in einer Fahrt: von hier aus umkehren, oder für ein neues Ziel auf der Karte neu beginnen
      if (s.fahrt) {
        const mitten = s.offen && !ziel && s.ziel;
        s.fahrt.beenden();
        s.offen = null;
        if (mitten) herauszoomen();
        else aufKarte();
        if (!ziel) return;
      }
      fahren(ziel);
    };
    addEventListener('popstate', onWechsel);
    return () => removeEventListener('popstate', onWechsel);
  }, [orte, fahren]);

  const k = inhalt.kacheln;

  return (
    <>
      <main className={`reise ${offen && !flug ? 'reise--dahinter' : ''}`} inert={Boolean(offen)}>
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
      {/* Liegt von Anfang an unsichtbar bereit: Beim Klick muss die Seite nicht erst entstehen, der Faden läuft sofort los */}
      <Lesen inhalt={inhalt} bausteine={bausteine} orte={orte} start={offen} sprung={sprung} bereit={!offen} flug={flug || !offen} blatt={blatt} seite={seite} onBereich={onBereich} onZurueck={zurueck} onStart={zumStart}>
        {children}
      </Lesen>
    </>
  );
}
