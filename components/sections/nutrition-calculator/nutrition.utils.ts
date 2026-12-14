import type {
  ActivityLevel,
  Evaluation,
  FieldErrors,
  FieldKey,
  NutritionEstimate,
  NutritionInput,
  Sex,
  UnitSystem,
} from "./nutrition.types";

/**
 * Resting energy uses the Mifflin-St Jeor equation:
 * Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO.
 * A new predictive equation for resting energy expenditure in healthy individuals.
 * Am J Clin Nutr. 1990;51(2):241-247.
 *
 * Activity multipliers are the standard factors applied with that equation in
 * clinical dietetics. The product is an estimated maintenance need. No calorie
 * deficit is applied.
 *
 * Protein for sedentary adults uses the adult RDA of 0.8 g/kg/day
 * (Institute of Medicine, Dietary Reference Intakes). Light, moderate, and
 * very active levels use 1.0, 1.2, and 1.4 g/kg/day. 1.4 g/kg is the lower end
 * of ranges discussed for exercising adults, not an upper athletic target.
 */

const LB_PER_KG = 2.2046226218;
const CM_PER_INCH = 2.54;

const AGE_MIN = 18;
const AGE_MAX = 80;
const CM_MIN = 122;
const CM_MAX = 218;
const INCH_MIN = 48;
const INCH_MAX = 86;
const KG_MIN = 36;
const KG_MAX = 227;
const LB_MIN = 80;
const LB_MAX = 500;
const BMI_MIN = 16;
const BMI_MAX = 45;
const CALORIE_MIN = 1000;
const CALORIE_MAX = 6000;

const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

const PROTEIN_G_PER_KG: Record<ActivityLevel, number> = {
  sedentary: 0.8,
  light: 1,
  moderate: 1.2,
  active: 1.4,
};

const FIELD_ORDER: readonly FieldKey[] = ["age", "sex", "height", "weight", "activity"];

const UNSUPPORTED =
  "These details are outside the range this calculator can estimate reliably. A clinician can help interpret energy and protein needs.";

function readNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

function readInteger(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

function trimNumber(value: number, decimals: number): string {
  return value.toFixed(decimals).replace(/\.0+$/, "");
}

function roundTo(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function cmFromImperial(feetRaw: string, inchesRaw: string): string {
  if (feetRaw.trim() === "" && inchesRaw.trim() === "") return "";
  const feet = readInteger(feetRaw);
  const inches = inchesRaw.trim() === "" ? 0 : readInteger(inchesRaw);
  if (feet === null || inches === null) return "";
  return String(Math.round((feet * 12 + inches) * CM_PER_INCH));
}

function kgFromPounds(raw: string): string {
  if (raw.trim() === "") return "";
  const pounds = readNumber(raw);
  if (pounds === null) return "";
  return trimNumber(pounds / LB_PER_KG, 1);
}

function imperialHeightFromCm(raw: string): { feet: string; inches: string } {
  if (raw.trim() === "") return { feet: "", inches: "" };
  const cm = readNumber(raw);
  if (cm === null) return { feet: "", inches: "" };
  const totalInches = cm / CM_PER_INCH;
  let feet = Math.floor(totalInches / 12);
  let inches = Math.round(totalInches - feet * 12);
  if (inches === 12) {
    feet += 1;
    inches = 0;
  }
  return { feet: String(feet), inches: String(inches) };
}

function poundsFromKg(raw: string): string {
  if (raw.trim() === "") return "";
  const kg = readNumber(raw);
  if (kg === null) return "";
  return String(Math.round(kg * LB_PER_KG));
}

export function convertUnits(input: NutritionInput, next: UnitSystem): NutritionInput {
  if (next === input.units) return input;

  if (next === "metric") {
    return {
      ...input,
      units: "metric",
      heightCm: cmFromImperial(input.feet, input.inches),
      weightKg: kgFromPounds(input.weightLb),
    };
  }

  const height = imperialHeightFromCm(input.heightCm);
  return {
    ...input,
    units: "imperial",
    feet: height.feet,
    inches: height.inches,
    weightLb: poundsFromKg(input.weightKg),
  };
}

function restingEnergy(sex: Sex, kg: number, cm: number, age: number): number {
  const base = 10 * kg + 6.25 * cm - 5 * age;
  return sex === "male" ? base + 5 : base - 161;
}

function firstInvalid(errors: FieldErrors): FieldKey {
  return FIELD_ORDER.find((key) => errors[key]) ?? "age";
}

export function evaluate(input: NutritionInput): Evaluation {
  const errors: FieldErrors = {};

  if (input.age.trim() === "") {
    errors.age = "Enter your age.";
  } else if (readInteger(input.age) === null) {
    errors.age = "Enter your age using whole numbers.";
  } else {
    const age = readInteger(input.age) as number;
    if (age < AGE_MIN || age > AGE_MAX) {
      errors.age = "Enter an age from 18 to 80.";
    }
  }

  if (input.sex !== "female" && input.sex !== "male") {
    errors.sex = "Select female or male. The estimation formula uses these categories.";
  }

  let centimeters: number | null = null;
  let kilograms: number | null = null;

  if (input.units === "imperial") {
    const feetBlank = input.feet.trim() === "";
    const inchesBlank = input.inches.trim() === "";
    if (feetBlank && inchesBlank) {
      errors.height = "Enter your height.";
    } else if (feetBlank || readInteger(input.feet) === null || (!inchesBlank && readInteger(input.inches) === null)) {
      errors.height = "Enter your height in feet and inches.";
    } else {
      const feet = readInteger(input.feet) as number;
      const inches = inchesBlank ? 0 : (readInteger(input.inches) as number);
      if (inches < 0 || inches > 11) {
        errors.height = "Enter inches from 0 to 11.";
      } else {
        const totalInches = feet * 12 + inches;
        if (totalInches < INCH_MIN || totalInches > INCH_MAX) {
          errors.height = "Enter a height from 4 ft 0 in to 7 ft 2 in.";
        } else {
          centimeters = totalInches * CM_PER_INCH;
        }
      }
    }

    if (input.weightLb.trim() === "") {
      errors.weight = "Enter your weight.";
    } else if (readNumber(input.weightLb) === null) {
      errors.weight = "Enter your weight in pounds.";
    } else {
      const pounds = readNumber(input.weightLb) as number;
      if (pounds < LB_MIN || pounds > LB_MAX) {
        errors.weight = "Enter a weight from 80 to 500 lb.";
      } else {
        kilograms = pounds / LB_PER_KG;
      }
    }
  } else {
    if (input.heightCm.trim() === "") {
      errors.height = "Enter your height.";
    } else if (readNumber(input.heightCm) === null) {
      errors.height = "Enter your height in centimeters.";
    } else {
      const cm = readNumber(input.heightCm) as number;
      if (cm < CM_MIN || cm > CM_MAX) {
        errors.height = "Enter a height from 122 to 218 cm.";
      } else {
        centimeters = cm;
      }
    }

    if (input.weightKg.trim() === "") {
      errors.weight = "Enter your weight.";
    } else if (readNumber(input.weightKg) === null) {
      errors.weight = "Enter your weight in kilograms.";
    } else {
      const kg = readNumber(input.weightKg) as number;
      if (kg < KG_MIN || kg > KG_MAX) {
        errors.weight = "Enter a weight from 36 to 227 kg.";
      } else {
        kilograms = kg;
      }
    }
  }

  if (input.activity === "") {
    errors.activity = "Select an activity level.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, first: firstInvalid(errors) };
  }

  const age = readInteger(input.age) as number;
  const sex = input.sex as Sex;
  const activity = input.activity as ActivityLevel;
  const cm = centimeters as number;
  const kg = kilograms as number;
  const bmi = kg / (cm / 100) ** 2;

  if (bmi < BMI_MIN || bmi > BMI_MAX) {
    return { status: "unsupported", message: UNSUPPORTED };
  }

  const calories = roundTo(restingEnergy(sex, kg, cm, age) * ACTIVITY_FACTORS[activity], 10);
  const proteinGrams = Math.round(kg * PROTEIN_G_PER_KG[activity]);

  if (
    !Number.isFinite(calories) ||
    !Number.isFinite(proteinGrams) ||
    calories < CALORIE_MIN ||
    calories > CALORIE_MAX ||
    proteinGrams < 25 ||
    proteinGrams > 320
  ) {
    return { status: "unsupported", message: UNSUPPORTED };
  }

  const estimate: NutritionEstimate = { calories, proteinGrams };
  return { status: "ok", estimate };
}

export function formatCalories(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

export function focusTarget(field: FieldKey, units: UnitSystem): string {
  if (field === "height") return units === "metric" ? "nutrition-height" : "nutrition-height-feet";
  if (field === "weight") return "nutrition-weight";
  if (field === "age") return "nutrition-age";
  if (field === "sex") return "nutrition-sex";
  return "nutrition-activity";
}
