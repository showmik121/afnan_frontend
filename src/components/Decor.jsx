// Floating decoration shapes for the hero (leaves, beans, slices…).
const slicePaths = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
  const p = (d) => [50 + 38 * Math.cos((d * Math.PI) / 180), 50 + 38 * Math.sin((d * Math.PI) / 180)];
  const [x1, y1] = p(a - 18), [x2, y2] = p(a + 18);
  return `M50 50 L${x1} ${y1} A38 38 0 0 1 ${x2} ${y2}z`;
});

const SHAPES = {
  leaf: (c) => (<svg viewBox="0 0 60 90"><path d="M30 2C6 26 4 60 30 88 56 60 54 26 30 2z" fill={c} /><path d="M30 10v74" stroke="rgba(255,255,255,.45)" strokeWidth="2" /></svg>),
  pod: (c) => (<svg viewBox="0 0 40 70"><ellipse cx="20" cy="35" rx="15" ry="32" fill={c} /><path d="M20 5v60" stroke="rgba(0,0,0,.15)" strokeWidth="2" /></svg>),
  drop: (c) => (<svg viewBox="0 0 50 70"><path d="M25 2C12 24 4 36 4 46a21 21 0 0 0 42 0c0-10-8-22-21-44z" fill={c} /><ellipse cx="17" cy="44" rx="5" ry="9" fill="rgba(255,255,255,.6)" /></svg>),
  bean: (c) => (<svg viewBox="0 0 60 80"><ellipse cx="30" cy="40" rx="26" ry="36" fill={c} /><path d="M30 6c-12 16 12 52 0 68" stroke="rgba(0,0,0,.35)" strokeWidth="4" fill="none" /></svg>),
  slice: (c) => (<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill={c} /><circle cx="50" cy="50" r="40" fill="#FFB65C" />{slicePaths.map((d, i) => <path key={i} d={d} fill="#FFA033" stroke="#FFE7C2" strokeWidth="2" />)}<circle cx="50" cy="50" r="5" fill="#FFE7C2" /></svg>),
  cube: (c) => (<svg viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="16" fill={c} /><rect x="14" y="12" width="26" height="12" rx="6" fill="rgba(255,255,255,.45)" /></svg>),
  seed: (c) => (<svg viewBox="0 0 30 20"><ellipse cx="15" cy="10" rx="13" ry="8" fill={c} /></svg>),
};

// [shape, colour, width px, left, top, rotation, parallax depth, in front of pack]
export const DECOR = {
  tea: [['leaf', '#3E9A46', 90, '9%', '20%', -30, 0.6], ['leaf', '#2E7D32', 60, '82%', '16%', 40, 0.9], ['pod', '#8DBE5A', 40, '62%', '60%', 25, 1.2, 1], ['leaf', '#58B05E', 64, '34%', '64%', 120, 1.4, 1], ['pod', '#A3C96B', 34, '30%', '30%', -20, 0.4], ['leaf', '#2E7D32', 44, '74%', '78%', -60, 1.1]],
  milk: [['drop', '#FFFFFF', 66, '11%', '22%', -12, 0.6], ['drop', '#FFFFFF', 46, '82%', '18%', 14, 0.9], ['leaf', '#4F8F45', 60, '62%', '62%', 30, 1.3, 1], ['drop', '#F7F5EF', 36, '36%', '66%', -6, 1.2, 1], ['leaf', '#6AA35A', 44, '74%', '78%', -50, 0.5]],
  coffee: [['bean', '#5B2E1A', 66, '10%', '20%', -25, 0.7], ['bean', '#6E3A22', 52, '82%', '16%', 30, 0.9], ['bean', '#4A2414', 58, '62%', '62%', -40, 1.4, 1], ['bean', '#7A4228', 40, '36%', '66%', 60, 1.2, 1], ['bean', '#5B2E1A', 30, '32%', '32%', 10, 0.4], ['leaf', '#3E8E4A', 54, '74%', '76%', 40, 1.1]],
  orange: [['slice', '#F28C1C', 110, '8%', '18%', 0, 0.6], ['slice', '#F28C1C', 76, '80%', '14%', 0, 0.9], ['slice', '#F28C1C', 84, '60%', '60%', 0, 1.3, 1], ['seed', '#2A2A2A', 22, '37%', '66%', 20, 1.2, 1], ['seed', '#3A3A3A', 16, '32%', '36%', -20, 0.5], ['leaf', '#3E8E4A', 50, '74%', '78%', 60, 1.1]],
  mango: [['cube', '#FFB300', 66, '10%', '22%', -12, 0.6], ['cube', '#F5A300', 50, '82%', '18%', 16, 0.9], ['cube', '#FFC233', 60, '62%', '62%', -22, 1.3, 1], ['seed', '#2A2A2A', 20, '37%', '66%', 20, 1.2, 1], ['leaf', '#3E8E4A', 60, '74%', '76%', -40, 1.1], ['cube', '#FFB300', 34, '32%', '34%', 30, 0.4]],
};

export default function Decor({ set, mouse }) {
  return DECOR[set].map(([k, c, w, x, y, r, d, front], i) => (
    <div
      key={`${set}-${i}`}
      className={`decor decor-in${front ? ' front' : ''}`}
      aria-hidden="true"
      style={{
        width: w, left: x, top: y, animationDelay: `${120 + i * 60}ms`,
        transform: `translate(${mouse.x * d * 30}px, ${mouse.y * d * 30}px) rotate(${r}deg)`,
      }}
    >
      {SHAPES[k](c)}
    </div>
  ));
}
