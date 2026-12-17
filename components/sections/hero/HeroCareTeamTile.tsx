"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { careTeam } from "@/components/sections/care-team/careTeam.data";
import styles from "./Hero.module.scss";

const INTERVAL_MS = 2000;
const RING_RADIUS = 18;

const doctors = careTeam.flatMap((doctor) =>
  doctor.image ? [{ ...doctor, image: doctor.image }] : [],
);

// Lead with the doctor the hero was designed around, then the rest in team order.
const leadIndex = Math.max(
  0,
  doctors.findIndex((doctor) => doctor.id === "dr-benjamin-krasne"),
);
const ordered = [...doctors.slice(leadIndex), ...doctors.slice(0, leadIndex)];

type Slide = { active: number; prev: number | null };

/**
 * Hero "care team" tile. Cycles through physicians every 2s with a
 * sunrise reveal: each new portrait opens as a circle rising from the
 * bottom edge, with a warm glow. Pauses on hover/focus; static when the
 * user prefers reduced motion.
 */
export function HeroCareTeamTile({ tag }: { tag: string }) {
  const [slide, setSlide] = useState<Slide>({ active: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const show = (next: number) =>
    setSlide((current) =>
      next === current.active ? current : { active: next, prev: current.active },
    );

  const autoplay = !paused && !reducedMotion && ordered.length > 1;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => {
      setSlide((current) => ({
        active: (current.active + 1) % ordered.length,
        prev: current.active,
      }));
    }, INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, slide.active]);

  const current = ordered[slide.active];

  return (
    <div
      className={styles.team}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className={`${styles.tileMedia} ${styles.teamStage}`} aria-hidden="true">
        {ordered.map((doctor, index) => (
          <Image
            key={doctor.id}
            src={doctor.image}
            alt=""
            fill
            preload={index === 0}
            sizes="(max-width: 899px) 82vw, 32vw"
            className={styles.teamPhoto}
            style={{ objectPosition: doctor.objectPosition }}
            data-state={
              index === slide.active ? "active" : index === slide.prev ? "prev" : "idle"
            }
          />
        ))}
        {slide.prev !== null && <span key={slide.active} className={styles.teamGlow} />}
      </div>

      <div className={styles.tileBody}>
        <span className={styles.tileTag}>{tag}</span>
        <div key={current.id} className={styles.teamInfo}>
          <p className={styles.tileTitle}>{current.name}</p>
          {current.specialty && <p className={styles.teamSpecialty}>{current.specialty}</p>}
        </div>

        <div className={styles.teamFaces} role="group" aria-label="Choose a physician">
          {ordered.map((doctor, index) => {
            const isActive = index === slide.active;

            return (
              <button
                key={doctor.id}
                type="button"
                className={styles.teamFace}
                data-active={isActive}
                aria-pressed={isActive}
                aria-label={`Show ${doctor.name}`}
                onClick={() => show(index)}
              >
                <span className={styles.teamFaceImageWrap}>
                  <Image
                    src={doctor.image}
                    alt=""
                    fill
                    sizes="32px"
                    className={styles.teamFaceImage}
                  />
                </span>
                {isActive && (
                  <svg
                    key={`${slide.active}-${autoplay}`}
                    className={styles.teamRing}
                    viewBox="0 0 40 40"
                    aria-hidden="true"
                    data-running={autoplay}
                  >
                    <circle
                      cx="20"
                      cy="20"
                      r={RING_RADIUS}
                      pathLength={100}
                      style={{ animationDuration: `${INTERVAL_MS}ms` }}
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
