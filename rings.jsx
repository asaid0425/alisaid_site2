// Two interlocking rings — Ali (peach) + Emma (lavender). Overlap = sync.
// `pulse` (0..100) drives the score shown in the overlap.

const PulseRings = ({ pulse = 84, aliMood = 88, emmaMood = 80, size = 320, breathing = true }) => {
  // geometry
  const w = size;
  const h = size * 0.86;
  const r = size * 0.31;
  const cy = h * 0.52;
  const cxA = w * 0.36;
  const cxB = w * 0.64;
  const sw = Math.max(6, size * 0.028);

  // ring stroke offsets — partial fill for each based on mood
  const C = 2 * Math.PI * r;
  const aliFill = aliMood / 100;
  const emmaFill = emmaMood / 100;

  return (
    <div style={{ position: 'relative', width: w, height: h, margin: '0 auto' }}>
      {/* ambient glow behind */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at ${cxA}px ${cy}px, oklch(from var(--ali) l c h / 0.30), transparent 38%),
                     radial-gradient(circle at ${cxB}px ${cy}px, oklch(from var(--emma) l c h / 0.28), transparent 38%),
                     radial-gradient(circle at 50% ${cy}px, oklch(from var(--sync) l c h / 0.18), transparent 30%)`,
        filter: 'blur(6px)', borderRadius: '50%',
      }} />

      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'relative', zIndex: 1 }}>
        <defs>
          <linearGradient id="aliGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.86 0.11 50)" />
            <stop offset="100%" stopColor="oklch(0.70 0.14 30)" />
          </linearGradient>
          <linearGradient id="emmaGrad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.84 0.08 320)" />
            <stop offset="100%" stopColor="oklch(0.66 0.10 305)" />
          </linearGradient>
          <radialGradient id="syncGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.95 0.04 30)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="oklch(0.95 0.04 30)" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>

        {/* central sync halo */}
        <circle cx={w/2} cy={cy} r={r*0.7} fill="url(#syncGlow)" />

        {/* faint full tracks */}
        <g opacity="0.32">
          <circle cx={cxA} cy={cy} r={r} stroke="oklch(0.85 0.03 45)" strokeWidth={sw*0.55} fill="none" />
          <circle cx={cxB} cy={cy} r={r} stroke="oklch(0.85 0.03 320)" strokeWidth={sw*0.55} fill="none" />
        </g>

        {/* Ali ring — clockwise from top */}
        <g className={breathing ? 'breathe' : ''} style={{ transformBox: 'fill-box', transformOrigin: `${cxA}px ${cy}px` }}>
          <circle
            cx={cxA} cy={cy} r={r}
            stroke="url(#aliGrad)" strokeWidth={sw} fill="none"
            strokeLinecap="round"
            strokeDasharray={`${C*aliFill} ${C}`}
            transform={`rotate(-90 ${cxA} ${cy})`}
            filter="url(#softGlow)"
          />
        </g>

        {/* Emma ring — counter-clockwise */}
        <g className={breathing ? 'breathe-slow' : ''} style={{ transformBox: 'fill-box', transformOrigin: `${cxB}px ${cy}px` }}>
          <circle
            cx={cxB} cy={cy} r={r}
            stroke="url(#emmaGrad)" strokeWidth={sw} fill="none"
            strokeLinecap="round"
            strokeDasharray={`${C*emmaFill} ${C}`}
            transform={`rotate(-90 ${cxB} ${cy}) scale(-1 1) translate(${-2*cxB} 0)`}
            filter="url(#softGlow)"
          />
        </g>

        {/* labels above each ring */}
        <text x={cxA - r*0.05} y={cy - r - sw - 10} fill="var(--ink-3)" fontSize="10" letterSpacing="2" textAnchor="middle" fontFamily="var(--sans)">ALI</text>
        <text x={cxB + r*0.05} y={cy - r - sw - 10} fill="var(--ink-3)" fontSize="10" letterSpacing="2" textAnchor="middle" fontFamily="var(--sans)">EMMA</text>

        {/* mood values under labels */}
        <text x={cxA - r*0.6} y={cy} fill="var(--ink-2)" fontSize="11" textAnchor="middle" fontFamily="var(--sans)">{aliMood}</text>
        <text x={cxB + r*0.6} y={cy} fill="var(--ink-2)" fontSize="11" textAnchor="middle" fontFamily="var(--sans)">{emmaMood}</text>
      </svg>

      {/* center score — absolutely positioned overlay */}
      <div style={{
        position: 'absolute', left: '50%', top: cy, transform: 'translate(-50%, -50%)',
        zIndex: 2, textAlign: 'center', pointerEvents: 'none',
      }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: size * 0.22, lineHeight: 0.95, color: 'var(--ink)', letterSpacing: '-0.03em' }}>{pulse}</div>
        <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--ink-3)', marginTop: 4 }}>pulse</div>
      </div>
    </div>
  );
};

// Compact version for the partner view / cards
const MiniRing = ({ value = 84, color = 'var(--ali)', size = 64, label }) => {
  const r = size * 0.42;
  const C = 2 * Math.PI * r;
  const fill = value / 100;
  const sw = size * 0.09;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} stroke={`oklch(from ${color} l c h / 0.18)`} strokeWidth={sw*0.7} fill="none" />
        <circle cx={size/2} cy={size/2} r={r}
          stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round"
          strokeDasharray={`${C*fill} ${C}`}
          transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
        fontFamily: 'var(--serif)', fontSize: size*0.32, color: 'var(--ink)',
      }}>{value}</div>
    </div>
  );
};

// Tiny sparkline component
const Spark = ({ data, color = 'var(--ali)', w = 100, h = 28, fill = false }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const range = Math.max(1, max - min);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return [x, y];
  });
  const d = pts.map(([x,y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`)).join(' ');
  const fillD = fill ? `${d} L${w},${h} L0,${h} Z` : null;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="spark">
      {fill && <path d={fillD} fill={`oklch(from ${color} l c h / 0.15)`} />}
      <path d={d} stroke={color} strokeWidth="1.5" />
    </svg>
  );
};

Object.assign(window, { PulseRings, MiniRing, Spark });
