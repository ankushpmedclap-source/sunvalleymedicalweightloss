"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  createRevealTimeline,
  ensureGsap,
  revealLines,
  revealScaleRule,
} from "@/components/motion/reveal";
import styles from "./PatientReviews.module.scss";

ensureGsap();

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
        const tl = createRevealTimeline(section, "top 78%");

        revealLines(tl, lines, 0, { yPercent: 132, duration: 0.8, stagger: 0.12, ease: "power2.out" });

        if (copy) {
          tl.fromTo(
            copy,
            { y: 14 },
            { y: 0, duration: 0.7, ease: "power2.out", clearProps: "transform" },
            0.16,
          );
        }

        if (google) {
          tl.fromTo(google, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 0.22);
        }

        if (mark) {
          tl.fromTo(mark, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: "power2.out" }, 0.1);
        }

        if (reviews.length) {
          tl.fromTo(
            reviews,
            { y: 18 },
            { y: 0, duration: 0.7, stagger: 0.06, ease: "power2.out", clearProps: "transform" },
            0.12,
          );
        }

        if (rules.length) {
          revealScaleRule(tl, rules, "x", 0.12, { duration: 0.55, stagger: 0.05 });
        }

        if (quotes.length) {
          tl.fromTo(
            quotes,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" },
            0.15,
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

        const scrubTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        scrubTl
          .fromTo(columnA, { y: 0 }, { y: () => -setup().travel }, 0)
          .fromTo(columnB, { y: 0 }, { y: () => setup().travel * 0.65 }, 0);

        const fill = root.querySelector<HTMLElement>("[data-review-progress-fill]");
        const dot = root.querySelector<HTMLElement>("[data-review-progress-dot]");
        const track = root.querySelector<HTMLElement>("[data-review-progress]");
        const mark = root.querySelector<HTMLElement>("[data-reviews-mark]");
        const glow = root.querySelector<HTMLElement>("[data-reviews-glow]");

        if (fill) {
          scrubTl.fromTo(
            fill,
            { scaleY: 0 },
            { scaleY: 1, transformOrigin: "top center" },
            0,
          );
        }

        if (dot && track) {
          scrubTl.fromTo(
            dot,
            { y: 0 },
            { y: () => Math.max(0, track.clientHeight - 14) },
            0,
          );
        }

        if (mark) {
          scrubTl.fromTo(mark, { y: 28 }, { y: -34 }, 0);
        }

        if (glow) {
          scrubTl.fromTo(glow, { y: 14 }, { y: -16 }, 0);
        }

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
          scrubTl.scrollTrigger?.kill();
          scrubTl.kill();
          focus.kill();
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
