"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./FinalCta.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

function assemble(section: HTMLElement, travel: number) {
  const left = section.querySelectorAll<HTMLElement>("[data-cta-motion='left']");
  const right = section.querySelectorAll<HTMLElement>("[data-cta-motion='right']");
  const rules = section.querySelectorAll<HTMLElement>("[data-cta-rule]");
  const eyebrow = section.querySelector<HTMLElement>("[data-cta-eyebrow]");
  const lines = section.querySelectorAll<HTMLElement>("[data-cta-line]");
  const button = section.querySelector<HTMLElement>("[data-cta-button]");
  const outer = section.querySelectorAll<HTMLElement>("[data-cta-drift='outer']");
  const inner = section.querySelectorAll<HTMLElement>("[data-cta-drift='inner']");

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 88%",
      end: "top 38%",
      scrub: 1.2,
    },
  });

  timeline
    .fromTo(
      left,
      {
        x: (index) => -(travel * (index === 0 ? 1 : 1.35)),
        rotation: (index) => (index === 0 ? -8 : -4),
        scale: 0.92,
      },
      { x: 0, rotation: 0, scale: 1, stagger: 0.08, ease: "power2.out", duration: 0.62 },
      0,
    )
    .fromTo(
      right,
      {
        x: (index) => travel * (index === 0 ? 1.35 : 1),
        rotation: (index) => (index === 0 ? 4 : 8),
        scale: 0.92,
      },
      { x: 0, rotation: 0, scale: 1, stagger: 0.08, ease: "power2.out", duration: 0.62 },
      0,
    )
    .fromTo(rules, { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power2.out" }, 0.4)
    .fromTo(eyebrow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 }, 0.48)
    .fromTo(
      lines,
      { yPercent: 110 },
      { yPercent: 0, stagger: 0.1, duration: 0.26, ease: "power2.out" },
      0.54,
    )
    .fromTo(
      button,
      { y: 26, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.2, ease: "power2.out" },
      0.76,
    );

  gsap.fromTo(
    outer,
    { y: 16 },
    {
      y: -16,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    },
  );

  gsap.fromTo(
    inner,
    { y: 8 },
    {
      y: -8,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    },
  );
}

export function FinalCtaAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>("[data-final-cta]");
      if (!section) return;

      const motion = gsap.matchMedia();

      motion.add("(min-width: 1101px) and (prefers-reduced-motion: no-preference)", () => {
        assemble(section, 240);
      });

      motion.add(
        "(min-width: 801px) and (max-width: 1100px) and (prefers-reduced-motion: no-preference)",
        () => {
          assemble(section, 140);
        },
      );

      motion.add("(max-width: 800px) and (prefers-reduced-motion: no-preference)", () => {
        assemble(section, 56);
      });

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
