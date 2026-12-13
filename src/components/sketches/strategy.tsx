import type { SketchDef } from "./types";

/** Unsorted rows top to bottom, with each sector's score; the animation re-ranks them. */
const SECTORS: [name: string, score: number, cls: string][] = [
  ["B", 0.42, "sB"], ["E", 0.3, "sE"], ["A", 0.92, "sA"], ["D", 0.55, "sD"], ["C", 0.72, "sC"],
];

export const gtm: SketchDef = {
  domain: "strategy",
  label: "Five target sectors are scored on attractiveness for AI entry, then re-ranked so the strongest rises to the top",
  caption: "Sectors scored, then ranked",
  draw: (s) => (
    <>
      {SECTORS.map(([name, score, cls], i) => (
        <g key={name} className={s[cls]}>
          <text x="20" y={35 + i * 28} className={s.t}>Sector {name}</text>
          <rect
            x="80"
            y={24 + i * 28}
            width={Math.round(score * 220)}
            height="14"
            className={name === "A" ? s.topBar : `${s.fill} ${s.faint}`}
          />
        </g>
      ))}
      <text x="20" y="174" className={s.t}>Score, rank, then go to market</text>
    </>
  ),
};

/** Each system box: label, tidy position, and how far it starts from there in the tangle. */
const SYSTEMS: [label: string, x: number, y: number, dx: number, dy: number][] = [
  ["Warehouse", 24, 40, 150, 70],
  ["Inventory", 124, 40, -60, 90],
  ["Finance", 224, 40, -170, 40],
  ["Sales", 74, 120, 140, -70],
  ["Spreadsheets", 174, 120, -110, -50],
];

export const castore: SketchDef = {
  domain: "strategy",
  label: "Disconnected systems tangled together by spreadsheets settle into a tidy modular set joined by one integration line",
  caption: "From spreadsheet tangle to modular systems",
  draw: (s) => (
    <>
      <g className={s.tangle}>
        <path d="M60 60 L250 140 M150 60 L90 140 M250 60 L60 130 M200 130 L120 60" className={`${s.stroke} ${s.dashed}`} />
      </g>
      <line x1="60" y1="94" x2="260" y2="94" className={`${s.bus} ${s.accentStroke}`} strokeWidth="2" />
      {SYSTEMS.map(([label, x, y, dx, dy]) => (
        <g key={label} className={s.system} style={{ ["--dx" as string]: `${dx}px`, ["--dy" as string]: `${dy}px` }}>
          <rect x={x} y={y} width="84" height="24" className={s.paperStroke} strokeWidth="1.5" />
          <text x={x + 8} y={y + 16} className={s.t}>{label}</text>
        </g>
      ))}
      <text x="24" y="172" className={s.t}>Modular now, full ERP deferred to £75m+</text>
    </>
  ),
};

/** A fixed 7 by 7 pattern, so the code looks the same on every render. */
const QR = "1110111100101110101011101001110101110100110111011";

export const carepass: SketchDef = {
  domain: "technology",
  label: "A QR code is scanned and opens a summary of a patient's allergies, medications and conditions",
  caption: "Scan the code, see what matters",
  draw: (s) => (
    <>
      <rect x="26" y="42" width="92" height="92" className={s.stroke} />
      {[...QR].map((bit, i) =>
        bit === "1" ? <rect key={i} x={30 + (i % 7) * 12} y={46 + Math.floor(i / 7) * 12} width="11" height="11" className={s.fill} /> : null,
      )}
      <line x1="22" y1="46" x2="122" y2="46" className={`${s.scan} ${s.accentStroke}`} strokeWidth="2" />
      <g className={s.card}>
        <rect x="146" y="42" width="156" height="92" className={s.paperStroke} strokeWidth="1.5" />
        <rect x="146" y="42" width="156" height="20" className={s.accentFill} />
        <text x="154" y="56" className={s.tInverse}>Patient summary</text>
        {["Allergies: penicillin", "Medications: 3", "Conditions: asthma"].map((row, i) => (
          <text key={row} x="154" y={82 + i * 18} className={s.t}>{row}</text>
        ))}
      </g>
      <text x="26" y="164" className={s.t}>Example data only</text>
    </>
  ),
};
