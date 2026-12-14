"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./HowItWorks.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function HowItWorksAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const viewport = root.querySelector<HTMLElement>("[data-hiw-viewport]");
      const progress = root.querySelector<HTMLElement>("[data-hiw-progress]");

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 900px)",
          mobile: "(max-width: 899px)",
        },
        (context) => {
          const reduce = Boolean(context.conditions?.reduce);
          const desktop = Boolean(context.conditions?.desktop);
          if (reduce) {
            gsap.set(progress, { scaleX: 1, transformOrigin: "left center" });
            return;
          }

          const entrance = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: "[data-hiw]",
              start: "top 78%",
              once: true,
            },
          });

          entrance
            .fromTo(
              "[data-hiw-line]",
              { yPercent: desktop ? 110 : 40 },
              {
                yPercent: 0,
                duration: desktop ? 0.85 : 0.6,
                stagger: 0.12,
                ease: "power4.out",
              },
            )
            .fromTo(
              "[data-hiw-copy]",
              { autoAlpha: 0, y: desktop ? 18 : 10 },
              { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 },
              "-=0.35",
            )
            .fromTo(
              "[data-hiw-reveal]",
              { autoAlpha: 0, scale: 1.08 },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.9,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.55",
            );

          if (!desktop) {
            if (!viewport || !progress) return;

            const update = () => {
              const max = viewport.scrollWidth - viewport.clientWidth;
              const value = max > 1 ? viewport.scrollLeft / max : 1;
              gsap.set(progress, {
                scaleX: value,
                transformOrigin: "left center",
              });
            };

            update();
            viewport.addEventListener("scroll", update, { passive: true });
            return () => viewport.removeEventListener("scroll", update);
          }

          gsap.set(progress, { scaleX: 1, transformOrigin: "left center" });
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={styles.animationRoot}>
      {children}
    </div>
  );
}
