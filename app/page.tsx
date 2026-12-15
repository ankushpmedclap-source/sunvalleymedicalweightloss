import { Hero } from "@/components/sections/hero/Hero";
import { HowItWorks } from "@/components/sections/how-it-works/HowItWorks";
import { TrustStrip } from "@/components/sections/trust-strip/TrustStrip";
import { MedicationShowcase } from "@/components/sections/medication-showcase/MedicationShowcase";
import { LifestyleStory } from "@/components/sections/lifestyle-story/LifestyleStory";
import { Pricing } from "@/components/sections/pricing/Pricing";
import { PatientReviews } from "@/components/sections/patient-reviews/PatientReviews";
import { NutritionCalculator } from "@/components/sections/nutrition-calculator/NutritionCalculator";
import { CareTeam } from "@/components/sections/care-team/CareTeam";
import { FinalCta } from "@/components/sections/final-cta/FinalCta";
import { Faq } from "@/components/sections/faq/Faq";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <TrustStrip />
      <MedicationShowcase />
      <LifestyleStory />
      <Pricing />
      <PatientReviews />
      <NutritionCalculator />
      <CareTeam />
      <FinalCta />
      <Faq />
    </main>
  );
}
