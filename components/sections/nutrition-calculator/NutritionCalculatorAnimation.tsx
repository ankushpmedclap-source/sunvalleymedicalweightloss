"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./NutritionCalculator.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type AssemblyScale = "desktop" | "tablet";

function pauseWhileEditing(form: HTMLFormElement, triggers: ScrollTrigger[]) {
  const pause = () => {
    triggers.forEach((trigger) => trigger.disable(false));
  };

  const resume = () => {
    triggers.forEach((trigger) => trigger.enable());
  };

  const onFocusIn = () => pause();

  const onFocusOut = (event: FocusEvent) => {
    const next = event.relatedTarget;
    if (next instanceof Node && form.contains(next)) return;
    if (next == null) return;
    resume();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (!(event.target instanceof Node) || form.contains(event.target)) return;
    resume();
  };

  form.addEventListener("focusin", onFocusIn);
  form.addEventListener("focusout", onFocusOut);
  document.addEventListener("pointerdown", onPointerDown);

  return () => {
    form.removeEventListener("focusin", onFocusIn);
    form.removeEventListener("focusout", onFocusOut);
    document.removeEventListener("pointerdown", onPointerDown);
  };
}

function assemble(root: HTMLElement, section: HTMLElement, scale: AssemblyScale) {
  const card = root.querySelector<HTMLElement>("[data-nutrition-card]");
  const ground = root.querySelector<HTMLElement>("[data-nutrition-shadow]");
  const form = root.querySelector<HTMLFormElement>("[data-nutrition-form]");
  const results = root.querySelector<HTMLElement>("[data-nutrition-results]");
  const photo = root.querySelector<HTMLElement>("[data-nutrition-photo]");
  const photoImage = root.querySelector<HTMLElement>("[data-nutrition-photo] img");
  const shade = root.querySelector<HTMLElement>("[data-nutrition-shade]");
  const curves = root.querySelectorAll<SVGPathElement>("[data-nutrition-curve]");
  const rule = root.querySelector<HTMLElement>("[data-nutrition-rule]");
  const lines = root.querySelectorAll<HTMLElement>("[data-nutrition-line]");
  const copy = root.querySelector<HTMLElement>("[data-nutrition-copy]");
  const rows = root.querySelectorAll<HTMLElement>("[data-nutrition-row]");
  const cta = root.querySelector<HTMLElement>("[data-nutrition-cta]");
  const title = root.querySelector<HTMLElement>("[data-nutrition-results-title]");
  const dial = root.querySelector<HTMLElement>("[data-nutrition-dial]");
  const protein = root.querySelector<HTMLElement>("[data-nutrition-protein]");
  const glow = root.querySelector<HTMLElement>("[data-nutrition-glow]");
  const note = root.querySelector<HTMLElement>("[data-nutrition-note]");

  if (!card || !form) return;

  const desktop = scale === "desktop";
  const rise = desktop ? 60 : 36;
  const triggers: ScrollTrigger[] = [];

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: section,
      start: "top 86%",
      end: "top 46%",
      scrub: 1.35,
    },
  });

  if (timeline.scrollTrigger) triggers.push(timeline.scrollTrigger);

  timeline.fromTo(
    card,
    { y: rise, scale: desktop ? 0.96 : 0.975, "--lift": 0 },
    { y: 0, scale: 1, "--lift": 1, duration: 0.32 },
    0,
  );

  if (ground) {
    timeline.fromTo(
      ground,
      { autoAlpha: 0, scaleX: 0.92 },
      { autoAlpha: 1, scaleX: 1, duration: 0.32 },
      0,
    );
  }

  if (curves.length) {
    timeline.fromTo(curves, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28 }, 0.16);
  }

  if (results) {
    timeline.fromTo(results, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.26 }, 0.12);
  }

  if (photo) {
    timeline.fromTo(photo, { xPercent: desktop ? 10 : 6 }, { xPercent: 0, duration: 0.4 }, 0.12);
  }

  if (shade) {
    timeline.fromTo(shade, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28 }, 0.16);
  }

  if (rule) {
    timeline.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.18 }, 0.28);
  }

  if (lines.length) {
    timeline.fromTo(
      lines,
      { yPercent: 110 },
      { yPercent: 0, stagger: 0.06, duration: 0.22 },
      0.32,
    );
  }

  if (copy) {
    timeline.fromTo(copy, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.16 }, 0.42);
  }

  if (rows.length) {
    timeline.fromTo(
      rows,
      { y: desktop ? 16 : 10, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.035, duration: 0.2 },
      0.46,
    );
  }

  if (cta) {
    timeline.fromTo(cta, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.16 }, 0.62);
  }

  if (title) {
    timeline.fromTo(title, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.16 }, 0.5);
  }

  if (dial) {
    timeline.fromTo(
      dial,
      { autoAlpha: 0, scale: 0.94 },
      { autoAlpha: 1, scale: 1, duration: 0.2 },
      0.56,
    );
  }

  if (glow) {
    timeline.fromTo(glow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.58);
  }

  if (protein) {
    timeline.fromTo(protein, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.16 }, 0.66);
  }

  if (note) {
    timeline.fromTo(note, { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14 }, 0.72);
  }

  if (photoImage) {
    const parallax = gsap.fromTo(
      photoImage,
      { y: 16, scale: 1.08 },
      {
        y: -18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 50%",
          end: "bottom 18%",
          scrub: 1.35,
        },
      },
    );

    if (parallax.scrollTrigger) triggers.push(parallax.scrollTrigger);
  }

  return pauseWhileEditing(form, triggers);
}

export function NutritionCalculatorAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const section = root.querySelector<HTMLElement>("[data-nutrition]");
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1101px) and (prefers-reduced-motion: no-preference)", () =>
        assemble(root, section, "desktop"),
      );

      mm.add("(min-width: 861px) and (max-width: 1100px) and (prefers-reduced-motion: no-preference)", () =>
        assemble(root, section, "tablet"),
      );

      mm.add("(max-width: 860px) and (prefers-reduced-motion: no-preference)", () => {
        const card = root.querySelector<HTMLElement>("[data-nutrition-card]");
        const rows = root.querySelectorAll<HTMLElement>("[data-nutrition-row]");
        const results = root.querySelector<HTMLElement>("[data-nutrition-results]");
        const targets = [card, results, ...rows].filter((node): node is HTMLElement => Boolean(node));

        gsap.fromTo(
          targets,
          { y: 22 },
          {
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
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
