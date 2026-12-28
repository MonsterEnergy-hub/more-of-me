// Ein starkes Bild pro Kachel statt eines verkleinerten Bildschirmfotos.
// Alles kommt aus dem Inhalt des Bereichs, damit Kachel und grosse Seite immer übereinstimmen.
export default function Motiv({ id, inhalt }) {
  const M = MOTIVE[id];
  return M ? <M b={inhalt[id]} motiv={inhalt.kacheln.motive[id]} /> : null;
}

const Zahl = ({ wert, text }) => (
  <span className="motiv__zahl"><strong>{wert}</strong><span>{text}</span></span>
);

const MOTIVE = {
  profil: ({ b }) => (
    <span className="motiv motiv--ikigai">
      <svg viewBox="0 0 100 100">
        {[[50, 33], [67, 50], [50, 67], [33, 50]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="30" />)}
        <circle className="motiv__punkt" cx="50" cy="50" r="5" />
      </svg>
      <span className="motiv__satz">{b.sweetSpot}</span>
    </span>
  ),
  erfahrung: ({ b }) => (
    <span className="motiv motiv--ikigaiwege">
      {b.ikigai.liste.map(w => (
        <span key={w.wort}><strong>{w.wort}</strong><span>{w.wo}</span></span>
      ))}
    </span>
  ),
  projekte: ({ motiv }) => (
    <span className="motiv motiv--projekte">
      {motiv.map(m => <img key={m.bild} src={m.bild} style={{ background: m.grund, objectFit: m.fuellen && 'cover' }} alt="" />)}
    </span>
  ),
  stimmen: ({ b, motiv }) => {
    const z = b.liste[motiv];
    return (
      <span className="motiv motiv--zitat">
        <span className="motiv__satz">«{z.zitat}»</span>
        <span>{z.von}</span>
      </span>
    );
  },
  ausbildung: ({ motiv }) => <span className="motiv motiv--zahlen"><Zahl wert={motiv[0]} text={motiv[1]} /></span>,
  skills: ({ motiv }) => <span className="motiv motiv--worte">{motiv.map(w => <span key={w}>{w}</span>)}</span>,
  mehr: ({ motiv }) => <span className="motiv motiv--fotos">{motiv.map(src => <img key={src} src={src} alt="" />)}</span>,
  kontakt: ({ motiv }) => <span className="motiv motiv--zahlen"><Zahl wert={motiv[0]} text={motiv[1]} /></span>,
};
