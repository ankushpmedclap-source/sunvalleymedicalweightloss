"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./LifestyleStory.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function LifestyleStoryAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>("[data-story]");
      const frame = root.querySelector<HTMLElement>("[data-story-frame]");
      const parallax = root.querySelector<HTMLElement>("[data-story-parallax]");
      if (!section || !frame || !parallax) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = root.querySelectorAll("[data-story-line]");
        const benefits = root.querySelectorAll("[data-story-benefit]");
        const separators = root.querySelectorAll("[data-story-separator]");
        const underline = root.querySelector<HTMLElement>("[data-story-underline]");
        const cta = root.querySelector<HTMLElement>("[data-story-cta]");

        gsap.killTweensOf(lines);
        gsap.set(lines, { y: 0, yPercent: 0, clearProps: "transform" });
        gsap.set(benefits, { autoAlpha: 0, y: 16 });
        gsap.set(separators, { scaleY: 0 });
        if (underline) gsap.set(underline, { scaleX: 0 });
        if (cta) gsap.set(cta, { autoAlpha: 0, y: 14 });
        gsap.set(frame, { xPercent: 0, autoAlpha: 1, clearProps: "visibility,opacity" });

        const reveal = () => ({
          trigger: section,
          start: "top 78%",
          once: true as const,
        });

        gsap.fromTo(
          lines,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            immediateRender: false,
            overwrite: "auto",
            scrollTrigger: reveal(),
          },
        );

        if (underline) {
          gsap.to(underline, {
            scaleX: 1,
            duration: 0.7,
            delay: 0.35,
            ease: "power2.out",
            scrollTrigger: reveal(),
          });
        }

        gsap.to(benefits, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: reveal(),
        });

        if (separators.length) {
          gsap.to(separators, {
            scaleY: 1,
            duration: 0.55,
            stagger: 0.12,
            delay: 0.28,
            ease: "power2.out",
            scrollTrigger: reveal(),
          });
        }

        if (cta) {
          gsap.to(cta, {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            delay: 0.45,
            ease: "power3.out",
            scrollTrigger: reveal(),
          });
        }

        gsap.fromTo(
          frame,
          { xPercent: 8 },
          {
            xPercent: 0,
            duration: 1.05,
            ease: "power3.out",
            immediateRender: false,
            overwrite: "auto",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          parallax,
          { y: 28 },
          {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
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
