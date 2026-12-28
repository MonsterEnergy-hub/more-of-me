import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Hero from '../sections/Hero.jsx';
import Bereich from './Bereich.jsx';
import { INHALTE } from './inhalte.jsx';
import { fadenBauen, klemmen, lagen, mischen, weich } from './karte.js';

const NAH = 2.4; // Zoom, mit dem die Kamera dem Faden beim Scrollen anfangs folgt
const WEG = 1.7; // Zoom während der Fahrt von Bereich zu Bereich

const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const istHoch = () => innerWidth < 760 && innerHeight > innerWidth;
const ausHash = bausteine => {
  const id = location.hash.slice(1);
  return bausteine.includes(id) ? id : null;
};

// Eine Reise am roten Faden: Startbildschirm, beim Scrollen folgt die Kamera dem Faden und zoomt heraus,
// bis alle Bereiche als Karte sichtbar sind. Ein Klick zoomt in den Bereich hinein.
export default function FadenKarte({ inhalt, profil, bausteine }) {
  const [hoch, setHoch] = useState(istHoch);
  const [offen, setOffen] = useState(() => ausHash(bausteine));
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

  const zielKamera = i => {
    const { w, h, geo } = z.current;
    const el = welt.current.querySelectorAll('.ort')[i];
    return { x: geo.punkte[i][0], y: geo.punkte[i][1], s: Math.min(5, Math.min(w / el.offsetWidth, h / el.offsetHeight)) };
  };

  // Geometrie bei jeder Grössenänderung neu
  useLayoutEffect(() => {
    const layout = () => {
      const s = z.current;
      s.w = welt.current.offsetWidth;
      s.h = welt.current.offsetHeight;
      setHoch(istHoch());
      s.geo = fadenBauen(s.w, s.h, bausteine.length, istHoch());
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
        s.kamera = zielKamera(bausteine.indexOf(s.offen));
        kameraSetzen();
      } else dispatchEvent(new Event('scroll'));
    };
    const ro = new ResizeObserver(layout);
    ro.observe(welt.current);
    layout();
    return () => ro.disconnect();
  }, [bausteine]);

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

  // Fahrt der Kamera: in einen Bereich hinein, heraus oder dem Faden entlang zum nächsten
  const fahren = useCallback(ziel => {
    const s = z.current;
    const von = s.offen;
    if (ziel === von || s.fahrt) return;
    const fertig = () => { s.fahrt = null; };
    s.offen = ziel;
    if (ruhig()) {
      if (ziel) zurKarte();
      setOffen(ziel);
      if (!ziel) dispatchEvent(new Event('scroll'));
      return;
    }
    fadenSetzen(s.geo.gesamt);
    welt.current.classList.add('welt--ganz');
    const k = s.kamera;
    if (!ziel) {
      // Heraus: zurück auf die ganze Karte
      zurKarte();
      s.ist = 2;
      setOffen(null);
      s.fahrt = gsap.to(k, { x: s.w / 2, y: s.h / 2, s: 1, duration: 0.95, ease: 'power3.inOut', onUpdate: kameraSetzen, onComplete: fertig });
      return;
    }
    const i = bausteine.indexOf(ziel);
    const nah = zielKamera(i);
    if (!von) {
      s.fahrt = gsap.timeline({ onComplete: fertig })
        .to(k, { ...nah, duration: 1, ease: 'power3.inOut', onUpdate: kameraSetzen })
        .call(() => { zurKarte(); setOffen(ziel); }, null, 0.72);
      return;
    }
    // Von Bereich zu Bereich: herauszoomen, dem Faden folgen, wieder hinein
    setOffen(null);
    const j = bausteine.indexOf(von);
    const sVon = k.s;
    const t = { v: 0 };
    s.fahrt = gsap.timeline({ onComplete: fertig })
      .to(t, {
        v: 1,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          const p = faden.current.getPointAtLength(mischen(s.geo.halte[j], s.geo.halte[i], t.v));
          const tief = Math.sin(Math.PI * t.v) ** 0.6;
          Object.assign(k, { x: p.x, y: p.y, s: mischen(mischen(sVon, nah.s, t.v), WEG, tief) });
          kameraSetzen();
        },
      })
      .call(() => setOffen(ziel), null, 1.25);
  }, [bausteine]);

  // Der offene Bereich steht im Link (#projekte): direkt verschickbar, und «Zurück» im Browser zoomt heraus
  const gehen = useCallback(id => {
    if (z.current.fahrt) return;
    const von = z.current.offen;
    fahren(id);
    const url = id ? `#${id}` : '#karte';
    if (id && !von) history.pushState(null, '', url);
    else history.replaceState(null, '', url);
  }, [fahren]);
  useEffect(() => {
    const onWechsel = () => fahren(ausHash(bausteine));
    addEventListener('popstate', onWechsel);
    if (z.current.offen) zurKarte();
    return () => removeEventListener('popstate', onWechsel);
  }, [bausteine, fahren]);

  // Fokus zurück auf die Kachel, aus der man kommt
  const zuletzt = useRef(offen);
  useEffect(() => {
    if (offen) zuletzt.current = offen;
    else if (zuletzt.current && !z.current.offen) document.getElementById(`ort-${zuletzt.current}`)?.focus({ preventScroll: true });
  }, [offen]);

  const k = inhalt.kacheln;
  const i = bausteine.indexOf(offen);
  const kachel = id => id && { id, titel: inhalt[id].kopf.nav };
  const Inhalt = INHALTE[offen];

  return (
    <>
      <main className="reise" id="top" inert={Boolean(offen)}>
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
                {bausteine.map((id, n) => {
                  const [x, y] = lagen(hoch)[n];
                  return (
                    <li key={id} className="ort" style={{ left: `${x}%`, top: `${y}%` }}>
                      <button type="button" id={`ort-${id}`} onClick={() => gehen(id)}>
                        <span className="ort__titel">{inhalt[id].kopf.nav}</span>
                        <span className="ort__text">{k.texte[id]}</span>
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
        <Bereich
          key={offen}
          titel={inhalt[offen].kopf.titel}
          name={inhalt[offen].kopf.nav}
          vorher={kachel(bausteine[i - 1])}
          nachher={kachel(bausteine[i + 1])}
          onGehen={gehen}
        >
          <Inhalt inhalt={inhalt} />
        </Bereich>
      )}
    </>
  );
}

export function Knaeuel() {
  return (
    <svg viewBox="0 0 22 22">
      <circle cx="11" cy="11" r="11" fill="var(--akzent)" />
      <path d="M2 8c6-4 12-4 18 0M1 12c7-4 13-4 20 0M3 17c5-3 11-3 16 0M7 1c-2 6-2 14 1 20M14 1c3 6 3 13 1 20" fill="none" stroke="rgb(0 0 0 / 0.35)" strokeWidth="1" />
    </svg>
  );
}
