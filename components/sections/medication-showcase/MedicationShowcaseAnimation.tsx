"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./MedicationShowcase.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

function shiftBetween(el: HTMLElement, target: HTMLElement) {
  const offset = (node: HTMLElement) => {
    let x = 0;
    let y = 0;
    let current: HTMLElement | null = node;
    while (current) {
      x += Number(gsap.getProperty(current, "x")) || 0;
      y += Number(gsap.getProperty(current, "y")) || 0;
      current = current.parentElement;
    }
    return { x, y };
  };
  const rect = el.getBoundingClientRect();
  const elOffset = offset(el);
  const layoutX = rect.left + rect.width / 2 - elOffset.x;
  const layoutY = rect.top + rect.height / 2 - elOffset.y;
  const mark = target.getBoundingClientRect();
  const markOffset = offset(target);
  return {
    x: mark.left + mark.width / 2 - markOffset.x - layoutX,
    y: mark.top + mark.height / 2 - markOffset.y - layoutY,
  };
}

export function MedicationShowcaseAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const nodes = <T extends Element>(selector: string) =>
        Array.from(root.querySelectorAll<T>(selector));

      const mm = gsap.matchMedia();

      const buildCinematic = (distance: number, peakScale: number) => {
        const section = root.querySelector<HTMLElement>("[data-med]");
        const center = root.querySelector<HTMLElement>("[data-med-center]");
        const vials = nodes<HTMLElement>("[data-med-vial]");
        const lands = nodes<HTMLElement>("[data-med-land]");
        if (!section || !center || vials.length < 2 || lands.length < 2) return;

        gsap.set(nodes("[data-med-light], [data-med-edge]"), { autoAlpha: 0 });
        gsap.set("[data-med-underline]", { transformOrigin: "left center" });

        vials.forEach((vial, index) => {
          const spread = index === 0 ? -36 : 36;
          gsap.set(vial, {
            x: () => shiftBetween(vial, center).x + spread,
            y: () => shiftBetween(vial, center).y + 200,
            scale: 0.65,
            rotation: index === 0 ? -15 : 15,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
          });
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.round(distance)}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.addLabel("entrance", 0)
          .addLabel("reveal", 20)
          .addLabel("split", 35)
          .addLabel("landing", 65)
          .addLabel("finale", 85)
          .addLabel("done", 100);

        nodes<HTMLElement>("[data-med-card]").forEach((card, index) => {
          const direction = index === 0 ? -1 : 1;
          tl.fromTo(
            card,
            { x: () => direction * Math.round(Math.min(window.innerWidth * 0.28, 340)) },
            { x: 0, duration: 48, ease: "power2.out" },
            0,
          );
        });

        tl.to(
            nodes("[data-med-word]"),
            { yPercent: 0, stagger: 1.1, duration: 8, ease: "power3.out" },
            2,
          )
          .to("[data-med-underline]", { scaleX: 1, duration: 8, ease: "power2.out" }, 10)
          .to("[data-med-intro]", { autoAlpha: 1, y: 0, duration: 8, ease: "power3.out" }, 12)
          .to("[data-med-edge]", { autoAlpha: 1, duration: 12, ease: "power2.out" }, 4)
          .to("[data-med-light]", { autoAlpha: 1, duration: 14, ease: "power1.out" }, 16)
          .to(
            "[data-med-shadow]",
            { autoAlpha: 0.45, scaleX: 1.2, duration: 12, ease: "power1.out" },
            18,
          )
          .to(
            "[data-med-shadow]",
            { autoAlpha: 0.8, scaleX: 0.8, duration: 12, ease: "power2.out" },
            68,
          );

        vials.forEach((vial, index) => {
          const land = lands[index];
          const spread = index === 0 ? -78 : 78;
          const midRotation = index === 0 ? -8 : 8;

          const restY = () => shiftBetween(vial, land).y - vial.offsetHeight * 0.5 + 6;

          tl.to(
            vial,
            {
              x: () => shiftBetween(vial, center).x + spread * 0.45,
              y: () => shiftBetween(vial, center).y + 70,
              scale: 0.9,
              rotation: index === 0 ? -12 : 12,
              autoAlpha: 1,
              duration: 20,
              ease: "power2.out",
            },
            0,
          )
            .to(
              vial,
              {
                x: () => shiftBetween(vial, center).x + spread,
                y: () => shiftBetween(vial, center).y,
                scale: peakScale,
                rotation: midRotation,
                autoAlpha: 1,
                duration: 15,
                ease: "power2.out",
              },
              20,
            )
            .to(
              vial,
              {
                x: () => shiftBetween(vial, land).x,
                y: () => restY() - 16,
                scale: 1.04,
                rotation: 0,
                duration: 30,
                ease: "power2.inOut",
              },
              35,
            )
            .to(
              vial,
              {
                x: () => shiftBetween(vial, land).x,
                y: restY,
                scale: 1,
                duration: 16,
                ease: "power2.out",
              },
              65,
            );
        });

        tl.to(
          nodes("[data-med-card-bg]"),
          {
            autoAlpha: 1,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 36px)",
            duration: 28,
            ease: "power2.inOut",
          },
          35,
        )
          .to(
            nodes("[data-med-badge]"),
            { autoAlpha: 1, y: 0, duration: 8, stagger: 3, ease: "power3.out" },
            70,
          )
          .to(
            nodes("[data-med-title]"),
            { autoAlpha: 1, y: 0, duration: 8, stagger: 3, ease: "power3.out" },
            74,
          )
          .to(
            nodes("[data-med-body]"),
            { autoAlpha: 1, y: 0, duration: 8, stagger: 3, ease: "power3.out" },
            78,
          )
          .to(
            nodes("[data-med-cta]"),
            { autoAlpha: 1, y: 0, duration: 8, stagger: 3, ease: "power3.out" },
            82,
          )
          .to(
            "[data-med-disclaimer]",
            { autoAlpha: 1, y: 0, duration: 8, ease: "power2.out" },
            88,
          );

        const depths = nodes<HTMLElement>("[data-med-depth]").map((el) => {
          const depth = el.dataset.medDepth === "leaf" ? 0.45 : 1;
          return {
            depth,
            x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
            rotation: gsap.quickTo(el, "rotation", { duration: 0.5, ease: "power3.out" }),
          };
        });

        const resetParallax = () => {
          depths.forEach((item) => {
            item.x(0);
            item.y(0);
            item.rotation(0);
          });
        };

        const onMove = (event: PointerEvent) => {
          if ((tl.scrollTrigger?.progress ?? 0) < 0.98) {
            resetParallax();
            return;
          }
          const bounds = section.getBoundingClientRect();
          const nx = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
          const ny = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
          depths.forEach((item) => {
            item.x(nx * 8 * item.depth);
            item.y(ny * 6 * item.depth);
            item.rotation(nx * 4 * item.depth);
          });
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", resetParallax);

        document.fonts?.ready.then(() => {
          if (root.isConnected) ScrollTrigger.refresh();
        });

        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", resetParallax);
        };
      };

      mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
        return buildCinematic(window.innerHeight * 2.25, 1.32);
      });

      mm.add(
        "(min-width: 768px) and (max-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (window.innerHeight < 640) return;
          return buildCinematic(window.innerHeight * 1.35, 1.12);
        },
      );

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = nodes<HTMLElement>("[data-med-card]");
        const vials = nodes<HTMLElement>("[data-med-vial]");

        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { x: index === 0 ? -88 : 88 },
            {
              x: 0,
              duration: 1.45,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            },
          );

          const parts = [
            vials[index],
            card.querySelector("[data-med-badge]"),
            card.querySelector("[data-med-title]"),
            card.querySelector("[data-med-body]"),
            card.querySelector("[data-med-cta]"),
          ].filter((part): part is Element => Boolean(part));

          gsap.fromTo(
            parts,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            },
          );
        });

        gsap.fromTo(
          nodes("[data-med-word], [data-med-intro], [data-med-disclaimer]"),
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root.querySelector("[data-med]"),
              start: "top 85%",
              once: true,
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
