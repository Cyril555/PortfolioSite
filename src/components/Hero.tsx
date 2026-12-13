import TriageGame from "./TriageGame";
import styles from "./Hero.module.css";

export const CV_PATH = "/Cyrilkumaar-Vijayakumar-CV.pdf";

const METRICS = [
  { value: "1st", label: "Anthropic × LSE Hackathon, 2026" },
  { value: "2 yrs", label: "NHS foundation training" },
  { value: "5", label: "Publications and conference papers" },
  { value: "4", label: "Languages spoken" },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.text}>
            <div className={styles.byline}>
              <img
                src="/profile.jpg"
                alt=""
                className={styles.photo}
                width={64}
                height={64}
                decoding="async"
              />
              <span>
                <b>Dr Cyrilkumaar Vijayakumar</b>
                <span>Doctor · Technologist · Strategist · London</span>
              </span>
            </div>
            <h1 className={styles.title}>Doctor turned technology consultant.</h1>
            <p className={styles.sub}>
              <span className={styles.focus}>Clinical AI, product and life-sciences strategy</span>
              {" · "}
              2 years on NHS wards · Synthax · LSE GMiM · Open from Sep 2027.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#work">
                Projects <span aria-hidden="true">→</span>
              </a>
              <a className={styles.secondary} href={CV_PATH} download>
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className={styles.play}>
            <TriageGame />
          </div>
        </div>

        <dl className={styles.metrics}>
          {METRICS.map((m) => (
            <div className={styles.metric} key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
