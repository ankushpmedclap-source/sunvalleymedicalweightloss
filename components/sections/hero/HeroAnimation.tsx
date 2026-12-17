"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { bindSectionRefresh, ensureGsap } from "@/components/motion/reveal";
import styles from "./Hero.module.scss";

ensureGsap();

export function HeroAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 900px)",
        },
        (context) => {
          if (context.conditions?.reduce) return;
          const desktop = Boolean(context.conditions?.desktop);
          const rise = desktop ? 22 : 12;

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.fromTo(
            "[data-hero-copy-item]",
            { autoAlpha: 0, y: rise },
            { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09 },
            0.1,
          );

          tl.fromTo(
            "[data-hero-highlight]",
            { autoAlpha: 0, x: desktop ? 16 : 0, y: desktop ? 0 : 10 },
            { autoAlpha: 1, x: 0, y: 0, duration: 0.7, stagger: 0.1 },
            0.35,
          );

          tl.fromTo(
            "[data-hero-tile]",
            { autoAlpha: 0, y: desktop ? 40 : 18 },
            { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.12 },
            0.45,
          );
        },
      );

      bindSectionRefresh(root);
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={styles.animationRoot}>
      {children}
    </div>
  );
}
