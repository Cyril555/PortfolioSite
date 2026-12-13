"use client";

import { useEffect, useRef, useState } from "react";
import { SKETCHES } from "./drawings";
import styles from "./Sketch.module.css";

interface Props {
  slug: string;
  /** "hover": plays while the nearest [data-sketch-host] is hovered or focused (in view on touch screens). "view": plays while on screen. */
  trigger?: "hover" | "view";
  className?: string;
}

/** A small animated diagram that explains a project. Pure SVG and CSS; paused until it is wanted. */
export default function Sketch({ slug, trigger = "view", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const sketch = SKETCHES[slug];

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const noHover = window.matchMedia("(hover: none)").matches;
    const host = node.closest<HTMLElement>("[data-sketch-host]");

    if (trigger === "hover" && host && !noHover) {
      const on = () => setPlaying(true);
      const off = () => setPlaying(false);
      host.addEventListener("pointerenter", on);
      host.addEventListener("pointerleave", off);
      host.addEventListener("focusin", on);
      host.addEventListener("focusout", off);
      return () => {
        host.removeEventListener("pointerenter", on);
        host.removeEventListener("pointerleave", off);
        host.removeEventListener("focusin", on);
        host.removeEventListener("focusout", off);
      };
    }

    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger]);

  if (!sketch) return null;

  return (
    <div
      ref={ref}
      className={`${styles.root} ${playing ? styles.playing : ""} ${className}`}
      style={{ ["--sk" as string]: `var(--${sketch.domain})` }}
    >
      <svg viewBox="0 0 320 180" role="img" aria-label={sketch.label} className={styles.svg}>
        {sketch.draw(styles)}
      </svg>
    </div>
  );
}
