import { useRef, useState } from 'react';
import { Skills } from '../sections/Abschnitt.jsx';
import { Ikigai } from '../sections/Profil.jsx';
import Kachelgitter from './Kachelgitter.jsx';

// Inhalt der aufgeklappten Kacheln: gleiche Texte wie in der Scroll-Ansicht, kompakter gesetzt.
// Erfahrung und Projekte bestehen selbst wieder aus kleinen Kacheln.

function Kompass({ inhalt }) {
  const p = inhalt.profil;
  return (
    <div className="k-spalten">
      <Ikigai felder={p.ikigai} mitte={p.sweetSpot} />
      <div>
        <p className="k-gross">{p.kernsatz}</p>
        <blockquote className="leitbild">{p.nordstern}</blockquote>
        {p.text.map(t => <p key={t}>{t}</p>)}
        {p.frage && <p className="kompass__frage">{p.frage}</p>}
        <ol className="wegleiste" aria-label="Mein Weg">
          {p.weg.map((w, i) => (
            <li key={w}>
              {i > 0 && <span className="wegleiste__pfeil" aria-hidden="true">→</span>}
              <span className="wegleiste__schritt">{w}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Erfahrung({ inhalt }) {
  const [offen, setOffen] = useState(null);
  const e = inhalt.erfahrung;
  const stationen = e.auswahl ? e.auswahl.map(id => e.stationen.find(s => s.id === id)).filter(Boolean) : e.stationen.filter(s => !e.ausblenden?.includes(s.id));
  const eintraege = stationen.map(s => ({
    id: s.id,
    marke: s.zeitraum,
    titel: s.firma.split(/,| \(/)[0], // ohne Ort und Zusatz; der volle Name steht im Inhalt
    text: s.rolle,
    inhalt: () => <Station s={s} />,
  }));
  return <Kachelgitter eintraege={eintraege} offen={offen} onWechsel={setOffen} ebene={3} className="kacheln--klein" />;
}

function Station({ s }) {
  return (
    <div className="k-spalten">
      <div>
        <p className="label">{s.firma}</p>
        <p className="k-kontext">{s.kontext}</p>
        {s.zahl && (
          <p className="station__zahl">
            <span className="station__wert">{s.zahl.wert}</span>
            <span>{s.zahl.label}</span>
          </p>
        )}
        {s.zitat && (
          <blockquote className="station__zitat">
            «{s.zitat.text}» <cite>{s.zitat.von}</cite>
          </blockquote>
        )}
      </div>
      <div>
        <ul className="station__punkte">{s.punkte.map(pt => <li key={pt}>{pt}</li>)}</ul>
        <Skills hard={s.hard} soft={s.soft} denkweise={s.denkweise} />
      </div>
    </div>
  );
}

function Projekte({ inhalt }) {
  const [offen, setOffen] = useState(null);
  const p = inhalt.projekte;
  const liste = (p.auswahl || p.liste.map(x => x.id)).map(id => p.liste.find(x => x.id === id)).filter(Boolean);
  const eintraege = liste.map(x => ({
    id: x.id,
    bild: x.bilder?.[0]?.src,
    marke: x.art,
    titel: x.titel,
    text: x.untertitel,
    inhalt: () => <Projekt x={x} />,
  }));
  return (
    <>
      <Kachelgitter eintraege={eintraege} offen={offen} onWechsel={setOffen} ebene={3} className="kacheln--klein kacheln--bilder" />
      {p.fussnote && <p className="fussnote">{p.fussnote}</p>}
    </>
  );
}

function Projekt({ x }) {
  return (
    <div className="k-spalten">
      <div>
        <p>{x.text}</p>
        <Medien liste={x.bilder || []} className="k-bilder" />
      </div>
      <div>
        <dl className="k-fall">
          {x.fall.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        {x.details?.length > 0 && <ul className="station__punkte">{x.details.map(d => <li key={d}>{d}</li>)}</ul>}
        <Skills hard={x.hard} soft={x.soft} denkweise={x.denkweise} />
      </div>
    </div>
  );
}

function Stimmen({ inhalt }) {
  return (
    <div className="k-stimmen">
      {inhalt.stimmen.liste.map(z => (
        <blockquote key={z.zitat}>
          <p>«{z.zitat}»</p>
          <footer className="label">{z.von}</footer>
        </blockquote>
      ))}
    </div>
  );
}

function Ausbildung({ inhalt }) {
  const a = inhalt.ausbildung;
  return (
    <div className="k-spalten">
      <ol className="liste-ausbildung">
        {a.stationen.map(s => (
          <li key={s.titel}>
            <p className="label">{s.zeitraum}</p>
            <h3>{s.titel}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="module">
        <p className="label">Ausgewählte Module · Note</p>
        <ul>
          {a.module.map(m => (
            <li key={m.name}>
              <span>{m.name}</span>
              <span className="module__note">{m.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Werkzeuge({ inhalt }) {
  const s = inhalt.skills;
  return (
    <div className="k-spalten">
      <div>
        <p className="label">{s.werkzeuge.titel}</p>
        <ul className="chips k-abstand">{s.werkzeuge.liste.map(t => <li key={t}>{t}</li>)}</ul>
        {s.zitat && <p className="zitat-klein">«{s.zitat.text}»</p>}
      </div>
      <div className="sprachen">
        <p className="label">Sprachen</p>
        <ul className="sprachen__liste">{[].concat(s.sprachen).map(x => <li key={x}>{x}</li>)}</ul>
      </div>
    </div>
  );
}

function Mensch({ inhalt }) {
  const m = inhalt.mehr;
  return (
    <>
      <div className="k-spalten">
        <p className="k-gross">«{m.zitat}»</p>
        <div>
          <ul className="chips">{m.interessen.map(i => <li key={i}>{i}</li>)}</ul>
          <p className="mehr__inspiration">{m.inspiration}</p>
        </div>
      </div>
      <Medien liste={(m.galerie || []).map(g => ({ ...g, alt: g.text }))} className="k-galerie" />
    </>
  );
}

// Vorschaubilder, die sich gross öffnen. Videos laden erst dann und laufen ohne Ton.
function Medien({ liste, className }) {
  const [gross, setGross] = useState(null);
  const dialog = useRef(null);
  const zeigen = m => { setGross(m); dialog.current?.showModal(); };
  return (
    <>
      <div className={className}>
        {liste.map(m => (
          <figure key={m.src}>
            <button type="button" onClick={() => zeigen(m)} aria-label={`${m.alt}, ${m.typ === 'video' ? 'Video abspielen' : 'gross anzeigen'}`}>
              <img src={m.poster || m.src} alt="" />
              {m.typ === 'video' && <span className="k-play" aria-hidden="true" />}
            </button>
            <figcaption>{m.text}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="bildzoom" aria-label={gross?.alt} onClick={() => dialog.current?.close()} onClose={() => setGross(null)}>
        {gross && (gross.typ === 'video'
          ? <video src={gross.src} poster={gross.poster} autoPlay muted loop playsInline aria-label={gross.alt} />
          : <img src={gross.src} alt={gross.alt} />)}
        <button type="button" className="bildzoom__zu" aria-label="Schliessen">×</button>
      </dialog>
    </>
  );
}

function Kontakt({ inhalt }) {
  const k = inhalt.kontakt;
  return (
    <>
      {k.fragen?.length > 0 && (
        <>
          <p className="label">{k.fragenTitel}</p>
          <dl className="fragen">
            {k.fragen.map(([f, a]) => (
              <div key={f}>
                <dt>{f}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {k.schluss && <p className="k-schluss">{k.schluss.satz}</p>}
      {k.schluss?.hoehepunkte && (
        <ul className="chips">{k.schluss.hoehepunkte.map(([z, t]) => <li key={z}>{z} {t}</li>)}</ul>
      )}
      <p className="k-gross">{k.frage}</p>
      <p>{k.text}</p>
    </>
  );
}

export const INHALTE = { profil: Kompass, erfahrung: Erfahrung, projekte: Projekte, ausbildung: Ausbildung, stimmen: Stimmen, skills: Werkzeuge, mehr: Mensch, kontakt: Kontakt };
