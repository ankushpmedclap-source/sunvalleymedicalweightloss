export type UnitSystem = "imperial" | "metric";

export type Sex = "female" | "male";

export type ActivityLevel = "sedentary" | "light" | "moderate" | "active";

export type NutritionInput = {
  units: UnitSystem;
  age: string;
  sex: "" | Sex;
  feet: string;
  inches: string;
  heightCm: string;
  weightLb: string;
  weightKg: string;
  activity: "" | ActivityLevel;
};

export type FieldKey = "age" | "sex" | "height" | "weight" | "activity";

export type FieldErrors = Partial<Record<FieldKey, string>>;

export type NutritionEstimate = {
  calories: number;
  proteinGrams: number;
};

export type Evaluation =
  | { status: "invalid"; errors: FieldErrors; first: FieldKey }
  | { status: "unsupported"; message: string }
  | { status: "ok"; estimate: NutritionEstimate };

export const emptyNutritionInput: NutritionInput = {
  units: "imperial",
  age: "",
  sex: "",
  feet: "",
  inches: "",
  heightCm: "",
  weightLb: "",
  weightKg: "",
  activity: "",
};
