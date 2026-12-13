import type { SketchDef } from "./types";
import { reframe, reviver, cognify } from "./technology";
import { cgm, vitaminD, dayCase } from "./medicine";
import { gtm, castore, carepass } from "./strategy";

/** One sketch per project slug. */
export const SKETCHES: Record<string, SketchDef> = {
  "reframe-ai": reframe,
  reviver,
  carepass,
  "adhd-education-platform": cognify,
  "continuous-glucose-monitoring": cgm,
  "vitamin-d-audit": vitaminD,
  "day-case-surgery-audit": dayCase,
  "castore-digital-strategy": castore,
  "us-ai-gtm-strategy": gtm,
};

export function sketchCaption(slug: string) {
  return SKETCHES[slug]?.caption;
}
