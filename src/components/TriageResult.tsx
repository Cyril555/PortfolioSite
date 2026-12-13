import Link from "next/link";
import { verdict, type Patient } from "@/lib/triage";
import styles from "./TriageGame.module.css";

interface Props {
  patients: Patient[];
  picks: string[];
  seconds: number;
  onNext: () => void;
}

/** Score card: the clinician's order beside the player's, with a one-line reason for each. */
export default function TriageResult({ patients, picks, seconds, onNext }: Props) {
  const correct = patients.filter((p, i) => picks[i] === p.id).length;

  return (
    <div className={styles.result} aria-live="polite">
      <p className={styles.score}>
        <b>{correct}/4</b> in the right place · {seconds}s
      </p>
      <p className={styles.verdict}>{verdict(correct)}</p>
      <ol className={styles.answers}>
        {patients.map((p, i) => {
          const yours = picks.indexOf(p.id) + 1;
          const match = yours === i + 1;
          return (
            <li key={p.id} className={match ? styles.match : styles.miss}>
              <span className={styles.who}>
                {i + 1}. {p.who}
              </span>
              <span className={styles.why}>{p.why}</span>
              <span className={styles.yours}>{match ? "You matched" : `You ranked ${yours}`}</span>
            </li>
          );
        })}
      </ol>
      <div className={styles.actions}>
        <button type="button" className={styles.start} onClick={onNext}>
          Next shift <span aria-hidden="true">→</span>
        </button>
        <Link href="/projects/reframe-ai" className={styles.link}>
          How I build this judgement into AI
        </Link>
      </div>
    </div>
  );
}
