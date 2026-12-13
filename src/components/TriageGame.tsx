"use client";

import { useState } from "react";
import { SHIFTS, shuffled } from "@/lib/triage";
import TriageResult from "./TriageResult";
import styles from "./TriageGame.module.css";

type Phase = "intro" | "play" | "done";

/** Hero mini game: tap four arrivals from most to least urgent, then compare with a clinician's order. */
export default function TriageGame() {
  const [shift, setShift] = useState(0);
  const [phase, setPhase] = useState<Phase>("intro");
  const [picks, setPicks] = useState<string[]>([]);
  const [startedAt, setStartedAt] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const patients = SHIFTS[shift];
  const cards = shuffled(patients, shift);

  function start() {
    setPicks([]);
    setStartedAt(Date.now());
    setPhase("play");
  }

  function pick(id: string) {
    if (picks.at(-1) === id) return setPicks(picks.slice(0, -1));
    if (picks.includes(id)) return;
    const next = [...picks, id];
    setPicks(next);
    if (next.length === patients.length) {
      setSeconds(Math.max(1, Math.round((Date.now() - startedAt) / 1000)));
      setPhase("done");
    }
  }

  function nextShift() {
    setShift((shift + 1) % SHIFTS.length);
    setPicks([]);
    setStartedAt(Date.now());
    setPhase("play");
  }

  return (
    <div className={styles.game}>
      <div className={styles.head}>
        <span className={styles.kicker}>Try a shift · {shift + 1} of {SHIFTS.length}</span>
        <h2 className={styles.title}>Who do you see first?</h2>
      </div>

      {phase === "intro" && (
        <div className={styles.intro}>
          <p>
            Four patients have just arrived in A&amp;E. Tap them from most to least urgent, then see how a
            clinician would rank them. It takes about 20 seconds.
          </p>
          <button type="button" className={styles.start} onClick={start}>
            Start the shift <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {phase === "play" && (
        <>
          <p className={styles.prompt} aria-live="polite">
            {picks.length === 0 ? "Tap the most urgent patient first." : `Picked ${picks.length} of 4. Tap your last pick again to undo.`}
          </p>
          <ul className={styles.cards}>
            {cards.map((p) => {
              const rank = picks.indexOf(p.id) + 1;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    className={`${styles.card} ${rank ? styles.picked : ""}`}
                    onClick={() => pick(p.id)}
                    aria-pressed={rank > 0}
                    aria-label={`${p.who}: ${p.complaint}. ${p.vitals}.${rank ? ` Ranked ${rank}.` : ""}`}
                  >
                    <span className={styles.rank} aria-hidden="true">{rank || ""}</span>
                    <span className={styles.who}>{p.who}</span>
                    <span className={styles.complaint}>{p.complaint}</span>
                    <span className={styles.vitals}>{p.vitals}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {phase === "done" && <TriageResult patients={patients} picks={picks} seconds={seconds} onNext={nextShift} />}

      <p className={styles.note}>Simplified teaching cases, not clinical advice.</p>
    </div>
  );
}
