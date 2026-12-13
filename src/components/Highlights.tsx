import Link from "next/link";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Sketch from "./sketches/Sketch";
import { sketchCaption } from "./sketches/drawings";
import { getProject } from "@/lib/projects";
import styles from "./Highlights.module.css";

/** One key project per discipline. Everything else lives on /work. */
const HIGHLIGHTS = [
  { discipline: "Medicine", tone: "medicine", context: "NHS · FY2 QI audit", slug: "vitamin-d-audit" },
  { discipline: "Technology", tone: "technology", context: "Hackathon winner", slug: "reframe-ai" },
  { discipline: "Strategy", tone: "strategy", context: "Castore Consulting", slug: "castore-digital-strategy" },
];

export default function Highlights() {
  return (
    <section className="band" id="work">
      <div className="frame">
        <SectionHead
          label="Selected work"
          title="Three disciplines, one perspective"
          aside={<p className={styles.hint}>Hover a project to watch it work</p>}
        />
        <ol className={styles.list}>
          {HIGHLIGHTS.map((h, i) => {
            const project = getProject(h.slug);
            if (!project) return null;
            const metric = project.metrics.find((m) => m.value);
            return (
              <li key={h.slug}>
                <Reveal delay={0.06 * i}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={styles.row}
                    data-sketch-host
                    style={{ ["--tone" as string]: `var(--${h.tone})`, ["--tone-soft" as string]: `var(--${h.tone}-soft)` }}
                  >
                    <div className={styles.text}>
                      <span className={styles.meta}>
                        <span className={styles.pill}>{h.discipline}</span>
                        <span>{h.context}</span>
                      </span>
                      <h3 className={styles.title}>{project.title}</h3>
                      {project.subtitle && <p className={styles.sub}>{project.subtitle}</p>}
                      <span className={styles.more}>
                        Read the case study <span aria-hidden="true">→</span>
                      </span>
                    </div>
                    {metric && (
                      <p className={styles.metric}>
                        <b>{metric.value}</b>
                        <span>{metric.label}</span>
                      </p>
                    )}
                    <figure className={styles.figure}>
                      <div className={styles.stage}>
                        <Sketch slug={project.slug} trigger="hover" />
                      </div>
                      <figcaption>{sketchCaption(project.slug)}</figcaption>
                    </figure>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <div className={styles.moreBar}>
          <Link href="/work" className={styles.moreLink}>
            <span className={styles.moreText}>See more work</span>
            <span className={styles.moreArrow} aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
