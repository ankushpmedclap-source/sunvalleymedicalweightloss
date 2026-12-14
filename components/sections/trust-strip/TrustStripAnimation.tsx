"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./TrustStrip.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function TrustStripAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const entrance = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.8 },
          scrollTrigger: {
            trigger: "[data-trust]",
            start: "top 85%",
            once: true,
          },
        });

        entrance
          .fromTo(
            "[data-trust-icon]",
            { autoAlpha: 0, scale: 0.85 },
            { autoAlpha: 1, scale: 1, stagger: 0.12 },
          )
          .fromTo(
            "[data-trust-copy]",
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.12 },
            "-=0.55",
          )
          .fromTo(
            "[data-trust-rule]",
            { scaleY: 0 },
            { scaleY: 1, stagger: 0.12, transformOrigin: "top center" },
            "-=0.7",
          );
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={styles.animationRoot}>
      {children}
    </div>
  );
}
