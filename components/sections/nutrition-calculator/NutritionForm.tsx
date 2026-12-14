import type { ActivityLevel, FieldErrors, NutritionInput, UnitSystem } from "./nutrition.types";
import styles from "./NutritionCalculator.module.scss";

const activities: { value: ActivityLevel; label: string }[] = [
  { value: "sedentary", label: "Sedentary, little movement" },
  { value: "light", label: "Light activity most days" },
  { value: "moderate", label: "Exercise 3–5 days a week" },
  { value: "active", label: "Hard exercise most days" },
];

type NutritionFormProps = {
  values: NutritionInput;
  errors: FieldErrors;
  onChange: (patch: Partial<NutritionInput>) => void;
  onUnits: (units: UnitSystem) => void;
};

export function NutritionForm({ values, errors, onChange, onUnits }: NutritionFormProps) {
  const metric = values.units === "metric";

  return (
    <div className={styles.fields} data-nutrition-input>
      <div className={styles.row} data-nutrition-row>
        <span className={styles.rowLabel} id="nutrition-units-label">
          Unit
        </span>
        <div className={styles.units} role="radiogroup" aria-labelledby="nutrition-units-label">
          <label className={styles.unit}>
            <input
              type="radio"
              name="nutrition-units"
              value="imperial"
              checked={values.units === "imperial"}
              onChange={() => onUnits("imperial")}
            />
            <span>Standard (ft / lb)</span>
          </label>
          <label className={styles.unit}>
            <input
              type="radio"
              name="nutrition-units"
              value="metric"
              checked={values.units === "metric"}
              onChange={() => onUnits("metric")}
            />
            <span>Metric (cm / kg)</span>
          </label>
        </div>
      </div>

      <div className={styles.row} data-nutrition-row>
        <label className={styles.rowLabel} htmlFor="nutrition-age">
          Age
        </label>
        <div className={styles.rowControl}>
          <input
            id="nutrition-age"
            className={errors.age ? `${styles.control} ${styles.invalid}` : styles.control}
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            aria-required="true"
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? "nutrition-age-error" : undefined}
            value={values.age}
            onChange={(event) => onChange({ age: event.target.value })}
          />
          {errors.age ? (
            <p id="nutrition-age-error" className={styles.error}>
              {errors.age}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.row} data-nutrition-row>
        <label className={styles.rowLabel} htmlFor="nutrition-sex">
          Sex
        </label>
        <div className={styles.rowControl}>
          <select
            id="nutrition-sex"
            className={errors.sex ? `${styles.control} ${styles.select} ${styles.invalid}` : `${styles.control} ${styles.select}`}
            aria-required="true"
            aria-invalid={Boolean(errors.sex)}
            aria-describedby={errors.sex ? "nutrition-sex-error" : "nutrition-sex-hint"}
            value={values.sex}
            onChange={(event) => onChange({ sex: event.target.value as NutritionInput["sex"] })}
          >
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
          <p id="nutrition-sex-hint" className={styles.srOnly}>
            Female or male, matching the category used by the calorie estimation formula.
          </p>
          {errors.sex ? (
            <p id="nutrition-sex-error" className={styles.error}>
              {errors.sex}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.row} data-nutrition-row>
        <span className={styles.rowLabel} id="nutrition-height-label">
          Height
        </span>
        <div className={styles.rowControl} role="group" aria-labelledby="nutrition-height-label">
          {metric ? (
            <div className={styles.adorned}>
              <input
                id="nutrition-height"
                className={errors.height ? `${styles.control} ${styles.invalid}` : styles.control}
                inputMode="decimal"
                autoComplete="off"
                maxLength={6}
                aria-required="true"
                aria-invalid={Boolean(errors.height)}
                aria-describedby={errors.height ? "nutrition-height-error" : undefined}
                value={values.heightCm}
                onChange={(event) => onChange({ heightCm: event.target.value })}
              />
              <span className={styles.suffix} aria-hidden="true">
                cm
              </span>
            </div>
          ) : (
            <div className={styles.split}>
              <div className={styles.adorned}>
                <input
                  id="nutrition-height-feet"
                  className={errors.height ? `${styles.control} ${styles.invalid}` : styles.control}
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={2}
                  aria-required="true"
                  aria-label="Height in feet"
                  aria-invalid={Boolean(errors.height)}
                  aria-describedby={errors.height ? "nutrition-height-error" : undefined}
                  value={values.feet}
                  onChange={(event) => onChange({ feet: event.target.value })}
                />
                <span className={styles.suffix} aria-hidden="true">
                  ft
                </span>
              </div>
              <div className={styles.adorned}>
                <input
                  id="nutrition-height-inches"
                  className={errors.height ? `${styles.control} ${styles.invalid}` : styles.control}
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={2}
                  aria-label="Height in inches"
                  aria-invalid={Boolean(errors.height)}
                  aria-describedby={errors.height ? "nutrition-height-error" : undefined}
                  value={values.inches}
                  onChange={(event) => onChange({ inches: event.target.value })}
                />
                <span className={styles.suffix} aria-hidden="true">
                  in
                </span>
              </div>
            </div>
          )}
          {errors.height ? (
            <p id="nutrition-height-error" className={styles.error}>
              {errors.height}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.row} data-nutrition-row>
        <label className={styles.rowLabel} htmlFor="nutrition-weight">
          Weight
        </label>
        <div className={styles.rowControl}>
          <div className={styles.adorned}>
            <input
              id="nutrition-weight"
              className={errors.weight ? `${styles.control} ${styles.invalid}` : styles.control}
              inputMode="decimal"
              autoComplete="off"
              maxLength={6}
              aria-required="true"
              aria-invalid={Boolean(errors.weight)}
              aria-describedby={errors.weight ? "nutrition-weight-error" : undefined}
              value={metric ? values.weightKg : values.weightLb}
              onChange={(event) =>
                onChange(metric ? { weightKg: event.target.value } : { weightLb: event.target.value })
              }
            />
            <span className={styles.suffix} aria-hidden="true">
              {metric ? "kg" : "lb"}
            </span>
          </div>
          {errors.weight ? (
            <p id="nutrition-weight-error" className={styles.error}>
              {errors.weight}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.row} data-nutrition-row>
        <label className={styles.rowLabel} htmlFor="nutrition-activity">
          Activity
        </label>
        <div className={styles.rowControl}>
          <select
            id="nutrition-activity"
            className={
              errors.activity ? `${styles.control} ${styles.select} ${styles.invalid}` : `${styles.control} ${styles.select}`
            }
            aria-required="true"
            aria-invalid={Boolean(errors.activity)}
            aria-describedby={errors.activity ? "nutrition-activity-error" : "nutrition-activity-hint"}
            value={values.activity}
            onChange={(event) => onChange({ activity: event.target.value as NutritionInput["activity"] })}
          >
            <option value="">Select</option>
            {activities.map((activity) => (
              <option key={activity.value} value={activity.value}>
                {activity.label}
              </option>
            ))}
          </select>
          <p id="nutrition-activity-hint" className={styles.srOnly}>
            Activity level
          </p>
          {errors.activity ? (
            <p id="nutrition-activity-error" className={styles.error}>
              {errors.activity}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
