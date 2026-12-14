"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./PatientReviews.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function PatientReviewsAnimation({
  expanded,
  children,
}: {
  expanded: boolean;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>("[data-reviews]");
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = root.querySelectorAll("[data-reviews-line]");
        const copy = root.querySelector<HTMLElement>("[data-reviews-copy]");
        const google = root.querySelector<HTMLElement>("[data-reviews-google]");
        const mark = root.querySelector<HTMLElement>("[data-reviews-mark]");
        const reviews = root.querySelectorAll("[data-review]");
        const rules = root.querySelectorAll("[data-review-rule]");
        const quotes = root.querySelectorAll("[data-review-quote]");
        const underline = root.querySelector<SVGPathElement>("[data-reviews-underline] path");

        const reveal = {
          trigger: section,
          start: "top 78%",
          once: true as const,
        };

        if (underline) {
          const length = underline.getTotalLength();
          gsap.set(underline, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(underline, {
            strokeDashoffset: 0,
            duration: 0.95,
            delay: 0.28,
            ease: "power2.out",
            scrollTrigger: reveal,
          });
        }

        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: reveal,
          },
        );

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 14 },
            {
              y: 0,
              duration: 0.7,
              delay: 0.16,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
              scrollTrigger: reveal,
            },
          );
        }

        if (google) {
          gsap.fromTo(
            google,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.6,
              delay: 0.22,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: reveal,
            },
          );
        }

        if (mark) {
          gsap.fromTo(
            mark,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.9,
              delay: 0.1,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: reveal,
            },
          );
        }

        if (reviews.length) {
          gsap.fromTo(
            reviews,
            { y: 18 },
            {
              y: 0,
              duration: 0.7,
              stagger: 0.06,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
              scrollTrigger: reveal,
            },
          );
        }

        if (rules.length) {
          gsap.fromTo(
            rules,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.55,
              stagger: 0.05,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: reveal,
            },
          );
        }

        if (quotes.length) {
          gsap.fromTo(
            quotes,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.4,
              stagger: 0.05,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: reveal,
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (expanded) {
        root.querySelectorAll("[data-review]").forEach((item) => {
          item.classList.remove(styles.reviewActive);
        });
        return;
      }

      const section = root.querySelector<HTMLElement>("[data-reviews]");
      const columnA = root.querySelector<HTMLElement>("[data-review-col='a']");
      const columnB = root.querySelector<HTMLElement>("[data-review-col='b']");
      if (!section || !columnA || !columnB) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 801px)", () => {
        const setup = () => {
          const rail = columnA.parentElement;
          const room = rail ? rail.clientHeight : 0;
          const overflowA = Math.max(0, columnA.scrollHeight - room);
          const overflowB = Math.max(0, columnB.scrollHeight - room);
          const narrow = window.matchMedia("(max-width: 1100px)").matches;
          const cap = narrow ? 72 : 120;
          const travel = Math.min(cap, Math.max(overflowA, overflowB, narrow ? 48 : 80));

          return { travel };
        };

        const scroll = {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
          invalidateOnRefresh: true,
        };

        const up = gsap.fromTo(
          columnA,
          { y: 0 },
          {
            y: () => -setup().travel,
            ease: "none",
            scrollTrigger: scroll,
          },
        );

        const down = gsap.fromTo(
          columnB,
          { y: 0 },
          {
            y: () => setup().travel * 0.65,
            ease: "none",
            scrollTrigger: scroll,
          },
        );

        const fill = root.querySelector<HTMLElement>("[data-review-progress-fill]");
        const dot = root.querySelector<HTMLElement>("[data-review-progress-dot]");
        const track = root.querySelector<HTMLElement>("[data-review-progress]");
        const mark = root.querySelector<HTMLElement>("[data-reviews-mark]");
        const glow = root.querySelector<HTMLElement>("[data-reviews-glow]");

        const progress = fill
          ? gsap.fromTo(
              fill,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                transformOrigin: "top center",
                scrollTrigger: scroll,
              },
            )
          : null;

        const indicator = dot && track
          ? gsap.fromTo(
              dot,
              { y: 0 },
              {
                y: () => Math.max(0, track.clientHeight - 14),
                ease: "none",
                scrollTrigger: scroll,
              },
            )
          : null;

        const quoteShift = mark
          ? gsap.fromTo(
              mark,
              { y: 28 },
              { y: -34, ease: "none", scrollTrigger: scroll },
            )
          : null;

        const glowShift = glow
          ? gsap.fromTo(
              glow,
              { y: 14 },
              { y: -16, ease: "none", scrollTrigger: scroll },
            )
          : null;

        let current: HTMLElement | null = null;
        const focus = ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: () => {
            const rail = columnA.parentElement;
            if (!rail) return;
            const box = rail.getBoundingClientRect();
            const center = box.top + box.height * 0.46;
            const items = rail.querySelectorAll<HTMLElement>("[data-review][data-approved='true']");
            let best: HTMLElement | null = null;
            let bestDist = Infinity;

            for (const item of items) {
              const itemBox = item.getBoundingClientRect();
              if (itemBox.bottom < box.top + 20 || itemBox.top > box.bottom - 20) continue;
              const dist = Math.abs(itemBox.top + itemBox.height / 2 - center);
              if (dist < bestDist) {
                bestDist = dist;
                best = item;
              }
            }

            if (best === current) return;
            current?.classList.remove(styles.reviewActive);
            best?.classList.add(styles.reviewActive);
            current = best;
          },
        });

        return () => {
          up.scrollTrigger?.kill();
          down.scrollTrigger?.kill();
          progress?.scrollTrigger?.kill();
          indicator?.scrollTrigger?.kill();
          quoteShift?.scrollTrigger?.kill();
          glowShift?.scrollTrigger?.kill();
          focus.kill();
          up.kill();
          down.kill();
          progress?.kill();
          indicator?.kill();
          quoteShift?.kill();
          glowShift?.kill();
          current?.classList.remove(styles.reviewActive);
          gsap.set([columnA, columnB], { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [expanded] },
  );

  return (
    <div ref={rootRef} className={styles.animationRoot}>
      {children}
    </div>
  );
}
