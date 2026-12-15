"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { NutritionCalculatorAnimation } from "./NutritionCalculatorAnimation";
import { NutritionForm } from "./NutritionForm";
import { NutritionResults } from "./NutritionResults";
import {
  emptyNutritionInput,
  type FieldErrors,
  type NutritionEstimate,
  type NutritionInput,
} from "./nutrition.types";
import { convertUnits, evaluate, focusTarget } from "./nutrition.utils";
import styles from "./NutritionCalculator.module.scss";

const CURVE = "M0.52,0 C0.44,0.14 0.46,0.30 0.50,0.46 C0.55,0.62 0.58,0.72 0.52,0.88 C0.49,0.96 0.50,1 0.50,1";

export function NutritionCalculator() {
  const [values, setValues] = useState<NutritionInput>(emptyNutritionInput);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [result, setResult] = useState<(NutritionEstimate & { revision: number }) | null>(null);
  const pendingFocus = useRef<string | null>(null);

  useEffect(() => {
    const id = pendingFocus.current;
    if (!id) return;
    pendingFocus.current = null;
    document.getElementById(id)?.focus();
  }, [errors, notice]);

  const update = (patch: Partial<NutritionInput>) => {
    setValues((current) => ({ ...current, ...patch }));
    setErrors((current) => {
      const next = { ...current };
      if ("age" in patch) delete next.age;
      if ("sex" in patch) delete next.sex;
      if ("feet" in patch || "inches" in patch || "heightCm" in patch) delete next.height;
      if ("weightLb" in patch || "weightKg" in patch) delete next.weight;
      if ("activity" in patch) delete next.activity;
      return next;
    });
    setNotice(null);
    setResult(null);
  };

  const onUnits = (units: NutritionInput["units"]) => {
    setValues((current) => convertUnits(current, units));
    setErrors((current) => {
      const next = { ...current };
      delete next.height;
      delete next.weight;
      return next;
    });
    setNotice(null);
    setResult(null);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const outcome = evaluate(values);

    if (outcome.status === "invalid") {
      setErrors(outcome.errors);
      setNotice(null);
      setResult(null);
      pendingFocus.current = focusTarget(outcome.first, values.units);
      return;
    }

    if (outcome.status === "unsupported") {
      setErrors({});
      setResult(null);
      setNotice(outcome.message);
      pendingFocus.current = "nutrition-status";
      return;
    }

    setErrors({});
    setNotice(null);
    setResult((current) => ({
      calories: outcome.estimate.calories,
      proteinGrams: outcome.estimate.proteinGrams,
      revision: (current?.revision ?? 0) + 1,
    }));
  };

  return (
    <NutritionCalculatorAnimation>
      <section
        id="nutrition-calculator"
        className={styles.section}
        data-nutrition
        aria-labelledby="nutrition-heading"
      >
        <div className={styles.wash} aria-hidden="true" />

        <form
          className={styles.form}
          data-nutrition-form
          noValidate
          autoComplete="off"
          onSubmit={onSubmit}
          aria-label="Nutrition calculator"
        >
          <div className={styles.stage} data-nutrition-stage>
            <div className={styles.ground} data-nutrition-shadow aria-hidden="true" />
            <div className={styles.card} data-nutrition-card>
              <div className={styles.formPane}>
                <div className={styles.intro}>
                  <h2 id="nutrition-heading" className={styles.heading}>
                    <span className={styles.lineMask}>
                      <span className={styles.line} data-nutrition-line>
                        Nutrition
                      </span>
                    </span>
                    <span className={styles.lineMask}>
                      <span className={`${styles.line} ${styles.lineAccent}`} data-nutrition-line>
                        Calculator
                      </span>
                    </span>
                  </h2>
                  <p className={styles.description} data-nutrition-copy>
                    Get a personalized estimate of your daily calorie and protein needs in seconds.
                  </p>
                </div>

                <NutritionForm values={values} errors={errors} onChange={update} onUnits={onUnits} />

                <button type="submit" className={`${styles.cta} btn-primary`} data-nutrition-cta>
                  <Calculator aria-hidden="true" strokeWidth={1.75} />
                  Calculate My Needs
                  <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                </button>
              </div>

              <NutritionResults result={result} notice={notice} />

              <svg className={styles.divider} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <clipPath id="nutrition-split" clipPathUnits="objectBoundingBox">
                    <path d={`${CURVE} L1,1 L1,0 Z`} />
                  </clipPath>
                </defs>
                <path className={styles.curveStroke} data-nutrition-curve d="M52,0 C44,14 46,30 50,46 C55,62 58,72 52,88 C49,96 50,100 50,100" />
                <path
                  className={styles.curveHighlight}
                  data-nutrition-curve
                  d="M52,0 C44,14 46,30 50,46 C55,62 58,72 52,88 C49,96 50,100 50,100"
                />
              </svg>
            </div>
          </div>

          <p className={styles.note} data-nutrition-note>
            <Info aria-hidden="true" strokeWidth={1.75} />
            <span>General estimates for educational purposes only and not individualized medical advice.</span>
          </p>
        </form>
      </section>
    </NutritionCalculatorAnimation>
  );
}
