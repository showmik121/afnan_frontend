// Soft botanical backdrop drawn behind product packs (leaves, beans, citrus) — pure SVG, no assets.
const LEAF = 'M0 0C10-13 30-13 42 0C30 13 10 13 0 0Z';

const Leaf = ({ x, y, r, s = 1, o = 0.5 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={LEAF} fill="currentColor" />
    <path d="M2 0H38" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
  </g>
);

const Bean = ({ x, y, r, s = 1, o = 0.55 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse rx="9" ry="13" fill="currentColor" />
    <path d="M-1 -12C5-4-5 4 1 12" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" fill="none" strokeLinecap="round" />
  </g>
);

const Slice = ({ x, y, s = 1, o = 0.6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r="15" fill="currentColor" />
    <circle r="12" fill="#fff" fillOpacity=".35" />
    {[0, 45, 90, 135].map((a) => <line key={a} x1="-12" x2="12" stroke="currentColor" strokeWidth="1.6" transform={`rotate(${a})`} />)}
  </g>
);

const Drop = ({ x, y, o = 0.5 }) => (
  <path transform={`translate(${x} ${y})`} d="M0 -5C4 1 4 5 0 5C-4 5 -4 1 0 -5Z" fill="#fff" opacity={o} />
);

export default function CardDecor({ kind = 'tea', color = '#2E8B3A' }) {
  return (
    <svg className="card-decor" viewBox="0 0 100 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ color }}>
      <circle cx="50" cy="62" r="40" fill="#fff" opacity=".55" />
      {(kind === 'tea' || kind === 'milk') && (<>
        <Leaf x="-4" y="22" r="40" s="1.1" />
        <Leaf x="70" y="104" r="-140" s="1.2" o={0.45} />
        <Leaf x="76" y="14" r="140" s=".7" o={0.35} />
        <Drop x="20" y="92" /><Drop x="84" y="52" />
      </>)}
      {kind === 'coffee' && (<>
        <Bean x="14" y="26" r="-25" s="1.1" />
        <Bean x="86" y="92" r="35" />
        <Bean x="82" y="22" r="60" s=".7" o={0.4} />
        <Leaf x="-6" y="100" r="-40" s=".9" o={0.35} />
        <Drop x="22" y="84" />
      </>)}
      {(kind === 'orange' || kind === 'mango') && (<>
        <Slice x="16" y="24" s="1.1" />
        <Slice x="86" y="92" s=".8" o={0.5} />
        <Leaf x="70" y="12" r="150" s=".8" o={0.4} />
        <Leaf x="-4" y="104" r="-30" s=".9" o={0.4} />
        <Drop x="84" y="44" />
      </>)}
    </svg>
  );
}
