"use client";

import { useState } from "react";
import Sketch from "./sketches/Sketch";
import { SKETCHES, sketchCaption } from "./sketches/drawings";
import styles from "./CaseStage.module.css";

/** The large live diagram at the top of a case study, with a replay control. */
export default function CaseStage({ slug }: { slug: string }) {
  const [run, setRun] = useState(0);
  const sketch = SKETCHES[slug];
  if (!sketch) return null;

  return (
    <section
      className={`frame ${styles.stage}`}
      aria-label="How it works"
      style={{ ["--tone" as string]: `var(--${sketch.domain})`, ["--tone-soft" as string]: `var(--${sketch.domain}-soft)` }}
    >
      <div className={styles.canvas}>
        <Sketch key={run} slug={slug} trigger="view" className={styles.sketch} />
      </div>
      <div className={styles.bar}>
        <span className={styles.caption}>
          <span className={styles.live} aria-hidden="true" />
          {sketchCaption(slug)}
        </span>
        <button type="button" className={styles.replay} onClick={() => setRun((n) => n + 1)}>
          Replay <span aria-hidden="true">↺</span>
        </button>
      </div>
    </section>
  );
}
