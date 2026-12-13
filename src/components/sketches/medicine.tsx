import type { SketchDef } from "./types";

const PRICKS: [number, number][] = [[30, 40], [90, 124], [150, 70], [210, 132], [270, 52], [300, 92]];

export const cgm: SketchDef = {
  domain: "medicine",
  label: "Sparse finger-prick readings swing out of range in cycle one; a continuous glucose trace stays in the target band in cycle two",
  caption: "Finger-prick gaps, then a continuous trace",
  draw: (s) => (
    <>
      <rect x="14" y="66" width="296" height="44" className={s.band} />
      <text x="18" y="60" className={s.t}>Target range</text>
      <g className={s.cycle1}>
        <polyline points={PRICKS.map((p) => p.join(",")).join(" ")} className={`${s.stroke} ${s.dashed}`} strokeWidth="1.2" />
        {PRICKS.map(([x, y]) => (
          <rect key={x} x={x - 3} y={y - 3} width="6" height="6" className={s.fill} />
        ))}
      </g>
      <path className={`${s.cycle2} ${s.accentStroke}`} d="M20 92 C60 72, 90 102, 120 86 S180 72, 210 90 S270 102, 306 82" strokeWidth="2.5" />
      <text className={s.label1} x="14" y="166">Cycle 1: finger-prick checks, with gaps</text>
      <text className={s.label2} x="14" y="166">Cycle 2: continuous monitoring, in range</text>
    </>
  ),
};

export const vitaminD: SketchDef = {
  domain: "medicine",
  label: "Vitamin D testing rises from 28.6 percent in cycle one to 59.3 percent in cycle two",
  caption: "Testing doubles between audit cycles",
  draw: (s) => (
    <>
      <line x1="40" y1="140" x2="290" y2="140" className={s.stroke} />
      <rect x="80" y="108.5" width="56" height="31.5" className={`${s.bar1} ${s.fill}`} />
      <rect x="190" y="74.8" width="56" height="65.2" className={`${s.bar2} ${s.accentFill}`} />
      <text x="88" y="100" className={s.t}>28.6%</text>
      <text x="198" y="66" className={`${s.t} ${s.late}`}>59.3%</text>
      <text x="84" y="156" className={s.t}>Cycle 1</text>
      <text x="194" y="156" className={s.t}>Cycle 2</text>
      <text x="196" y="30" className={`${s.t} ${s.late}`}>p = 0.022</text>
    </>
  ),
};

/** 51 repairs: 41 same-day, then 6 kept in for routine observation and 4 for clinical reasons. */
const CELLS = Array.from({ length: 51 }, (_, i) => ({
  x: 16 + (i % 17) * 17,
  y: 34 + Math.floor(i / 17) * 17,
  kind: i < 41 ? "home" : i < 47 ? "routine" : "clinical",
}));

export const dayCase: SketchDef = {
  domain: "medicine",
  label: "Of 51 hernia repairs, 41 went home the same day; six of the ten overnight stays were routine observation",
  caption: "41 of 51 home the same day",
  draw: (s) => (
    <>
      <text x="16" y="24" className={s.t}>51 consecutive repairs</text>
      {CELLS.map((c, i) => (
        <g key={i}>
          <rect
            x={c.x}
            y={c.y}
            width="12"
            height="12"
            className={c.kind === "home" ? `${s.cell} ${s.accentFill}` : s.stroke}
            style={c.kind === "home" ? { animationDelay: `${i * 0.05}s` } : undefined}
          />
          {c.kind === "routine" && <line x1={c.x} y1={c.y + 12} x2={c.x + 12} y2={c.y} className={s.stroke} />}
        </g>
      ))}
      <line x1="16" y1="104" x2="305" y2="104" className={s.track} />
      <line x1="247" y1="96" x2="247" y2="112" className={s.stroke} strokeWidth="1.5" />
      <text x="214" y="126" className={s.t}>80% standard</text>
      <text x="16" y="148" className={s.t}>Filled: home same day</text>
      <text x="16" y="164" className={s.t}>Slashed: kept in for routine observation</text>
    </>
  ),
};
