import { qualificationCta } from "@/config/cta";

export type HowItWorksStep = {
  step: string;
  title: string;
  description: string;
  image: string | null;
};

export const howItWorksContent = {
  eyebrow: "YOUR JOURNEY STARTS HERE",
  heading: ["A healthier you.", "Three simple steps."],
  description:
    "Personalized medical weight loss care, from the comfort of your home.",
  cta: qualificationCta,
  steps: [
    {
      step: "01",
      title: "Check if you qualify.",
      description:
        "Complete a simple online health assessment to help us understand your needs.",
      image: "/images/homepage/step-assessment.webp",
    },
    {
      step: "02",
      title: "Meet your provider.",
      description:
        "A licensed provider reviews your health history and determines an appropriate treatment plan.",
      image: "/images/homepage/step-consultation.webp",
    },
    {
      step: "03",
      title: "Begin your journey.",
      description:
        "If prescribed, receive your medication at home with ongoing medical support.",
      image: "/images/homepage/step-delivery.webp",
    },
  ] satisfies HowItWorksStep[],
};
