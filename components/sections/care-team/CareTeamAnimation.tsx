"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./CareTeam.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

function playEntrance(section: HTMLElement, layout: "row" | "stack") {
  const gallery = section.querySelector<HTMLElement>("[data-care-gallery]");
  const lines = section.querySelectorAll<HTMLElement>("[data-care-line]");
  const copy = section.querySelector<HTMLElement>("[data-care-copy]");
  const frames = section.querySelectorAll<HTMLElement>("[data-care-frame]");
  const panels = section.querySelectorAll<HTMLElement>("[data-care-panel]");
  const medias = section.querySelectorAll<HTMLElement>("[data-care-media]");

  if (!gallery || panels.length === 0) return;

  gallery.dataset.careMotion = "playing";
  gsap.set(frames, { yPercent: 108 });

  if (layout === "row") {
    gsap.set(panels, { flexGrow: 1 });
  } else {
    gsap.set(medias, { height: "7.5rem" });
  }

  const timeline = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: {
      trigger: section,
      start: "top 78%",
      once: true,
    },
    onComplete: () => {
      gsap.set(frames, { clearProps: "transform" });
      gsap.set(panels, { clearProps: "flexGrow" });
      gsap.set(medias, { clearProps: "height" });
      gsap.set([copy, ...lines].filter(Boolean), { clearProps: "all" });
      delete gallery.dataset.careMotion;
    },
  });

  timeline
    .fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.72, stagger: 0.08 }, 0)
    .fromTo(copy, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.22)
    .to(frames, { yPercent: 0, duration: 0.85, stagger: 0.09 }, 0.3);

  if (layout === "row") {
    timeline.to(
      panels,
      {
        flexGrow: (index) => (index === 0 ? 40 : 15),
        duration: 0.75,
        ease: "power3.inOut",
      },
      0.95,
    );
  } else {
    timeline.to(
      medias,
      {
        height: (index) => (index === 0 ? "22rem" : "5.75rem"),
        duration: 0.75,
        ease: "power3.inOut",
      },
      0.95,
    );
  }

  return () => {
    delete gallery.dataset.careMotion;
  };
}

export function CareTeamAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>("[data-care-team]");
      if (!section) return;

      const motion = gsap.matchMedia();

      motion.add("(min-width: 801px) and (prefers-reduced-motion: no-preference)", () =>
        playEntrance(section, "row"),
      );

      motion.add("(max-width: 800px) and (prefers-reduced-motion: no-preference)", () =>
        playEntrance(section, "stack"),
      );

      return () => motion.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={styles.animationRoot}>
      {children}
    </div>
  );
}
