import type { SketchDef } from "./types";

export const reframe: SketchDef = {
  domain: "technology",
  label: "A sycophancy score rises past 70 and triggers a debate between two agents, settled by a blinded judge",
  caption: "Score crosses 70, so a blinded debate starts",
  draw: (s) => (
    <>
      <path d="M30 130 A60 60 0 0 1 150 130" className={s.track} strokeWidth="6" />
      <path d="M125.3 81.5 A60 60 0 0 1 150 130" className={s.accentStroke} strokeWidth="6" />
      <line x1="120.6" y1="87.9" x2="130" y2="75" className={s.stroke} strokeWidth="1.5" />
      <text x="134" y="72" className={s.t}>70</text>
      <line className={s.needle} x1="90" y1="130" x2="42" y2="130" strokeWidth="2.5" />
      <rect x="86" y="126" width="8" height="8" className={s.fill} />
      <text x="30" y="154" className={s.t}>Sycophancy monitor</text>
      <g className={s.debate}>
        <rect x="196" y="122" width="22" height="22" className={s.stroke} strokeWidth="1.5" />
        <rect x="282" y="122" width="22" height="22" className={s.stroke} strokeWidth="1.5" />
        <text x="203" y="137" className={s.t}>A</text>
        <text x="289" y="137" className={s.t}>B</text>
        <path className={`${s.argue} ${s.stroke}`} d="M207 122 L250 62" strokeWidth="1.2" />
        <path className={`${s.argue} ${s.stroke}`} d="M293 122 L250 62" strokeWidth="1.2" />
        <rect className={s.verdict} x="238" y="38" width="24" height="24" strokeWidth="1.5" />
        <line x1="233" y1="46" x2="267" y2="46" className={s.stroke} strokeWidth="3" />
        <text x="216" y="30" className={s.t}>Blinded judge</text>
        <text x="226" y="164" className={s.t}>Debate</text>
      </g>
    </>
  ),
};

const DOTS: [lane: 1 | 2 | 3, delay: number, x: number][] = [
  [2, 0, 260], [1, 0.75, 230], [3, 1.5, 200], [2, 2.25, 170], [1, 3, 140], [3, 3.75, 120],
];

export const reviver: SketchDef = {
  domain: "technology",
  label: "Incoming emergency calls pass through a triage step and are sorted into three priority lanes",
  caption: "Calls sorted into priority lanes",
  draw: (s) => (
    <>
      {[46, 90, 134].map((y, i) => (
        <g key={y}>
          <line x1="96" y1={y} x2="306" y2={y} className={s.track} />
          <text x="290" y={y - 7} className={s.t}>P{i + 1}</text>
        </g>
      ))}
      <line x1="14" y1="90" x2="64" y2="90" className={s.track} />
      <rect x="56" y="82" width="16" height="16" className={s.stroke} strokeWidth="1.5" />
      <text x="44" y="118" className={s.t}>Triage</text>
      <text x="10" y="172" className={s.t}>Calls in, priority set, crew dispatched</text>
      {DOTS.map(([lane, delay, x], i) => (
        <rect
          key={i}
          x="-4"
          y="-4"
          width="8"
          height="8"
          className={`${s.dot} ${s[`lane${lane}`]} ${lane === 1 ? s.accentFill : s.fill}`}
          style={{ animationDelay: `-${delay}s`, ["--x" as string]: `${x}px` }}
        />
      ))}
    </>
  ),
};

const MODULES = [40, 100, 160, 220, 280];

export const cognify: SketchDef = {
  domain: "technology",
  label: "A patient works through five ADHD education modules while the clinician's view of their progress fills up",
  caption: "Modules completed, clinician sees progress",
  draw: (s) => (
    <>
      <line x1="40" y1="70" x2="280" y2="70" className={s.track} />
      {MODULES.map((x, i) => (
        <rect
          key={x}
          x={x - 11}
          y="59"
          width="22"
          height="22"
          className={`${s.module} ${s.stroke}`}
          strokeWidth="1.5"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
      <text x="22" y="44" className={s.t}>Patient modules</text>
      <text x="22" y="124" className={s.t}>Clinician view</text>
      <rect x="22" y="132" width="276" height="10" className={s.track} />
      <rect x="22" y="132" width="276" height="10" className={`${s.progress} ${s.accentFill}`} />
    </>
  ),
};
