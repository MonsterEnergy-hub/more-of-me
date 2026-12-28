import { knaeuelPfade, LICHT } from './wolle.js';

const PFADE = knaeuelPfade();

// Das gewickelte Knäuel als Teil eines SVG: Mitte (x, y), Radius r
export default function Wollknaeuel({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`}>
      <defs>
        <radialGradient id="wolle-licht" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1.05" fx="-0.35" fy="-0.42" fr="0.05">
          {LICHT.map(([stelle, farbe]) => <stop key={stelle} offset={stelle} stopColor={farbe} />)}
        </radialGradient>
      </defs>
      <circle r="0.98" fill="#421411" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {PFADE.map(([farbe, breite, d], i) => <path key={i} d={d} stroke={farbe} strokeWidth={breite} />)}
      </g>
      <circle r="1.03" fill="url(#wolle-licht)" />
    </g>
  );
}
