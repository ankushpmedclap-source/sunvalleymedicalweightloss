"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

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
          mobile: "(max-width: 899px)",
        },
        (context) => {
          const reduce = Boolean(context.conditions?.reduce);
          const desktop = Boolean(context.conditions?.desktop);
          if (reduce) return;

          const lineShift = desktop ? 112 : 42;
          const rise = desktop ? 28 : 12;

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.fromTo(
            "[data-hero-logo]",
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            0.05,
          );

          tl.fromTo(
            "[data-hero-bg]",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 1.15 },
            0,
          );

          tl.fromTo(
            "[data-hero-line='rear']",
            { yPercent: lineShift },
            {
              yPercent: 0,
              duration: desktop ? 1.05 : 0.7,
              stagger: 0.12,
              ease: "power4.out",
            },
            0.15,
          );

          tl.fromTo(
            "[data-hero-portrait]",
            { y: desktop ? 72 : 28, scale: 0.975, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: desktop ? 1.2 : 0.75,
              ease: "power3.out",
              transformOrigin: "50% 100%",
            },
            0.35,
          );

          tl.fromTo(
            "[data-hero-line='front']",
            { yPercent: lineShift },
            {
              yPercent: 0,
              duration: desktop ? 1.05 : 0.7,
              stagger: 0.12,
              ease: "power4.out",
            },
            0.5,
          );

          tl.fromTo(
            "[data-hero-copy-item]",
            { y: rise, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: desktop ? 0.85 : 0.55,
              stagger: 0.1,
            },
            0.6,
          );

          tl.fromTo(
            "[data-hero-cta]",
            { y: desktop ? 22 : 10, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7 },
            0.8,
          );

          tl.fromTo(
            "[data-hero-trust-item]",
            { y: desktop ? 22 : 10, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.12,
            },
            0.9,
          );

          tl.fromTo(
            "[data-hero-leaf]",
            { y: desktop ? 18 : 8, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.1,
              stagger: 0.08,
            },
            1.2,
          );

          if (!desktop) return;

          const parallax = (target: string, y: number) => {
            gsap.to(target, {
              y,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-hero]",
                start: "top top",
                end: "bottom top",
                scrub: 0.65,
              },
            });
          };

          parallax("[data-hero-parallax='background']", 64);
          parallax("[data-hero-parallax='rear']", -28);
          parallax("[data-hero-parallax='portrait']", -14);
          parallax("[data-hero-parallax='front']", -58);
          parallax("[data-hero-parallax='leaf']", 26);
        },
      );

      const refresh = () => ScrollTrigger.refresh();
      void document.fonts?.ready.then(refresh);
      const images = root.querySelectorAll("img");
      images.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", refresh, { once: true });
        }
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={styles.animationRoot}>
      {children}
    </div>
  );
}
