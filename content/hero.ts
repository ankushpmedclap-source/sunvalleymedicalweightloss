import { qualificationCta } from "@/config/cta";

/** Draft hero copy for the visual prototype. Replace from this module after approval. */
export const heroCopy = {
  eyebrow: "A MODERN APPROACH TO",
  headingLines: ["Medical", "Weight Loss"],
  description:
    "Personalized, virtual care with clinically guided treatment plans and ongoing support.",
  cta: qualificationCta,
  displayLines: ["YOUR", "HEALTH.", "YOUR", "JOURNEY."],
  trust: [
    {
      id: "licensed-providers",
      icon: "stethoscope",
      lines: ["Licensed", "U.S. Providers"],
    },
    {
      id: "virtual-care",
      icon: "laptop",
      lines: ["100%", "Virtual Care"],
    },
    {
      id: "medication-delivery",
      icon: "package",
      lines: ["Medication", "Delivered to You"],
    },
  ],
} as const;

export type HeroTrustIcon = (typeof heroCopy.trust)[number]["icon"];
