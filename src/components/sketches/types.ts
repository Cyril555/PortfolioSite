import type { ReactNode } from "react";

export type Styles = Record<string, string>;

export interface SketchDef {
  /** Which discipline colour the sketch's highlight uses. */
  domain: "medicine" | "technology" | "strategy";
  /** Screen-reader description of what the animation shows. */
  label: string;
  /** One line shown under the sketch. */
  caption: string;
  draw: (s: Styles) => ReactNode;
}
