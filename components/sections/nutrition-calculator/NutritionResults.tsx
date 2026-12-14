"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Drumstick } from "lucide-react";
import { formatCalories } from "./nutrition.utils";
import type { NutritionEstimate } from "./nutrition.types";
import styles from "./NutritionCalculator.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const RING_START = 100;
const RING_END = 28;

type NutritionResultsProps = {
  result: (NutritionEstimate & { revision: number }) | null;
  notice: string | null;
};

export function NutritionResults({ result, notice }: NutritionResultsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const previous = useRef({ calories: 0, protein: 0 });

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const ring = root.querySelector<SVGCircleElement>("[data-calorie-ring]");
      const calories = root.querySelector<HTMLElement>("[data-calorie-value]");
      const protein = root.querySelector<HTMLElement>("[data-protein-value]");
      const icon = root.querySelector<HTMLElement>("[data-protein-icon]");
      const sweep = root.querySelector<HTMLElement>("[data-results-sweep]");
      const glow = root.querySelector<HTMLElement>("[data-nutrition-glow]");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!result) {
        previous.current = { calories: 0, protein: 0 };
        if (ring) gsap.set(ring, { strokeDashoffset: RING_START });
        if (icon) gsap.set(icon, { scale: 1, clearProps: "transform" });
        if (sweep) gsap.set(sweep, { xPercent: -130 });
        return;
      }

      const fromCalories = previous.current.calories;
      const fromProtein = previous.current.protein;
      previous.current = { calories: result.calories, protein: result.proteinGrams };

      if (reduce) {
        if (ring) gsap.set(ring, { strokeDashoffset: RING_END });
        return;
      }

      if (ring) {
        gsap.fromTo(
          ring,
          { strokeDashoffset: RING_START },
          { strokeDashoffset: RING_END, duration: 1.05, ease: "power2.out" },
        );
      }

      if (calories) {
        const counter = { value: fromCalories };
        calories.textContent = formatCalories(counter.value);
        gsap.to(counter, {
          value: result.calories,
          duration: 1.05,
          ease: "power2.out",
          onUpdate: () => {
            calories.textContent = formatCalories(counter.value);
          },
        });
      }

      if (protein) {
        const counter = { value: fromProtein };
        protein.textContent = String(Math.round(counter.value));
        gsap.to(counter, {
          value: result.proteinGrams,
          duration: 0.95,
          ease: "power2.out",
          onUpdate: () => {
            protein.textContent = String(Math.round(counter.value));
          },
        });
      }

      if (icon) {
        gsap.fromTo(icon, { scale: 0.82 }, { scale: 1, duration: 0.7, ease: "power2.out" });
      }

      if (glow) {
        gsap.fromTo(glow, { opacity: 0.35 }, { opacity: 1, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" });
      }

      if (sweep) {
        gsap.fromTo(sweep, { xPercent: -130 }, { xPercent: 140, duration: 0.95, ease: "power2.inOut" });
      }
    },
    { dependencies: [result?.revision, notice], scope: rootRef },
  );

  const status = notice
    ? notice
    : result
      ? `Estimated daily calories ${formatCalories(result.calories)}. Estimated protein ${result.proteinGrams} grams.`
      : "Your estimate will appear here.";

  return (
    <div className={styles.resultsPane} id="nutrition-results" data-nutrition-results ref={rootRef}>
      <div className={styles.photo} data-nutrition-photo>
        <Image
          src="/images/homepage/Smiling Man Showcasing Weight Loss Vial.webp"
          alt=""
          fill
          sizes="(max-width: 860px) 100vw, 46vw"
          className={styles.photoImage}
        />
      </div>
      <div className={styles.photoShade} data-nutrition-shade aria-hidden="true" />
      <div className={styles.sweep} data-results-sweep aria-hidden="true" />
      <svg className={styles.mobileCap} viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 0 H400 V22 C320 46 210 6 110 28 C60 38 24 18 0 26 Z" />
        <path
          d="M0 26 C60 14 130 42 210 20 C290 2 350 28 400 16"
          fill="none"
          stroke="rgba(220, 228, 211, 0.7)"
          strokeWidth="3"
        />
      </svg>
      <div className={styles.resultsContent}>
        <h3 className={styles.resultsTitle} data-nutrition-results-title>
          Your Daily Targets
        </h3>
        <div className={styles.dialWrap} data-nutrition-dial>
          <div className={styles.glow} data-nutrition-glow aria-hidden="true" />
          <div className={styles.dial}>
            <svg className={styles.ring} viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <linearGradient id="nutrition-ring-stroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ff632f" />
                  <stop offset="52%" stopColor="#e8b860" />
                  <stop offset="100%" stopColor="#ff632f" />
                </linearGradient>
              </defs>
              <circle className={styles.ringTrack} cx="60" cy="60" r="46" />
              <circle
                className={styles.ringProgress}
                data-calorie-ring
                cx="60"
                cy="60"
                r="46"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={result ? RING_END : RING_START}
              />
            </svg>
            <div className={styles.dialText}>
              <span className={styles.calorieValue} data-calorie-value>
                {result ? formatCalories(result.calories) : "—"}
              </span>
              <span className={styles.unitLabel}>kcal/day</span>
            </div>
          </div>
        </div>
        <div className={styles.protein} data-nutrition-protein>
          <span className={styles.proteinIcon} data-protein-icon aria-hidden="true">
            <Drumstick strokeWidth={1.75} />
          </span>
          <span className={styles.proteinValue} data-protein-value>
            {result ? result.proteinGrams : "—"}
          </span>
          <span className={styles.proteinLabel}>g protein/day</span>
        </div>
        <p
          id="nutrition-status"
          tabIndex={notice ? -1 : undefined}
          role="status"
          className={result && !notice ? styles.srOnly : styles.status}
        >
          {status}
        </p>
      </div>
    </div>
  );
}
