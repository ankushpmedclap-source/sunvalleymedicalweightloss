"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Pricing.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function PricingAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>("[data-pricing]");
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = root.querySelectorAll("[data-pricing-line]");
        const rules = root.querySelectorAll<HTMLElement>("[data-pricing-rule]");
        const underline = root.querySelector<HTMLElement>("[data-pricing-underline]");
        const description = root.querySelector<HTMLElement>("[data-pricing-description]");
        const selector = root.querySelector<HTMLElement>("[data-pricing-selector]");
        const benefits = root.querySelectorAll("[data-pricing-benefit]");
        const separators = root.querySelectorAll("[data-pricing-separator]");

        const reveal = {
          trigger: section,
          start: "top 78%",
          once: true as const,
        };

        gsap.fromTo(
          lines,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: reveal,
          },
        );

        if (rules.length) {
          gsap.fromTo(
            rules,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.7,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: reveal,
            },
          );
        }

        if (underline) {
          gsap.fromTo(
            underline,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.65,
              delay: 0.28,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: reveal,
            },
          );
        }

        if (description) {
          gsap.fromTo(
            description,
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              delay: 0.18,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
              scrollTrigger: reveal,
            },
          );
        }

        if (selector) {
          gsap.fromTo(
            selector,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              delay: 0.12,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
              scrollTrigger: reveal,
            },
          );
        }

        ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          once: true,
          onEnter: () => {
            const narrow = window.matchMedia("(max-width: 900px)").matches;
            const cards = root.querySelectorAll<HTMLElement>("[data-pricing-card]");
            const features = root.querySelectorAll("[data-pricing-feature]");
            const checks = root.querySelectorAll("[data-pricing-check]");

            cards.forEach((card, index) => {
              const enter = card.dataset.enter;
              const x = narrow ? 0 : enter === "left" ? -42 : enter === "right" ? 42 : 0;
              const y = !narrow && enter === "up" ? 46 : narrow ? 18 : 28;

              gsap.fromTo(
                card,
                { x, y },
                {
                  x: 0,
                  y: 0,
                  duration: 0.9,
                  delay: index * 0.08,
                  ease: "power2.out",
                  clearProps: "transform",
                },
              );
            });

            if (features.length) {
              gsap.fromTo(
                features,
                { y: 10 },
                {
                  y: 0,
                  duration: 0.55,
                  stagger: 0.035,
                  delay: 0.2,
                  ease: "power2.out",
                  clearProps: "transform",
                },
              );
            }

            if (checks.length) {
              gsap.fromTo(
                checks,
                { scale: 0.65 },
                {
                  scale: 1,
                  duration: 0.4,
                  stagger: 0.035,
                  delay: 0.22,
                  ease: "power2.out",
                  transformOrigin: "center",
                  clearProps: "transform",
                },
              );
            }
          },
        });

        if (benefits.length) {
          gsap.fromTo(
            benefits,
            { y: 12 },
            {
              y: 0,
              duration: 0.6,
              stagger: 0.06,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
              scrollTrigger: {
                trigger: root.querySelector("[data-pricing-trust]") ?? section,
                start: "top 88%",
                once: true,
              },
            },
          );
        }

        if (separators.length) {
          gsap.fromTo(
            separators,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: root.querySelector("[data-pricing-trust]") ?? section,
                start: "top 88%",
                once: true,
              },
            },
          );
        }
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
