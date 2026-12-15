import { qualificationCta } from "@/config/cta";

/** Draft hero copy for the visual prototype. Replace from this module after approval. */
/**
 * Provisional hero social-proof configuration displayed above the main H1.
 * Update ratingLabel and trustedText once verified clinic review metrics are approved.
 */
export const heroCopy = {
  eyebrow: "A MODERN APPROACH TO",
  socialProof: {
    ratingLabel: "4.9/5 Ratings",
    trustedText: "Trusted by patients nationwide",
    avatars: [
      {
        src: "/images/homepage/Confident Woman in Peach Activewear.webp",
        alt: "Smiling Sun Valley patient in peach activewear",
        objectPosition: "50% 6%",
        transformOrigin: "50% 10%",
        scale: 1.65,
      },
      {
        src: "/images/homepage/calculator-right-banner.webp",
        alt: "Patient enjoying balanced nutrition meal",
        objectPosition: "58% 18%",
        transformOrigin: "58% 22%",
        scale: 1.55,
      },
      {
        src: "/images/homepage/hero-woman-orange.webp",
        alt: "Happy Sun Valley member stretching in orange activewear",
        objectPosition: "52% 24%",
        transformOrigin: "52% 27%",
        scale: 1.75,
      },
    ],
  },
  headingLines: ["Medical", "Weight Loss"],
  description:
    "Personalized, virtual care with clinically guided treatment plans and ongoing support.",
  cta: qualificationCta,
  displayLines: ["YOUR", "HEALTH.", "YOUR", "JOURNEY."],
  trust: [
    {
      id: "treatment-monitoring",
      icon: "pill",
      label: "Treatment Monitoring",
      tone: "warm",
    },
    {
      id: "dosing-options",
      icon: "pipette",
      label: "Dosing Options",
      tone: "ivory",
    },
    {
      id: "active-community",
      icon: "users",
      label: "Active Community",
      tone: "sage",
    },
    {
      id: "hassle-free-process",
      icon: "refresh",
      label: "Hassle-Free Process",
      tone: "sage",
    },
    {
      id: "expert-guidance",
      icon: "book",
      label: "Expert Guidance",
      tone: "warm",
    },
  ],
} as const;

export type HeroTrustIcon = (typeof heroCopy.trust)[number]["icon"];
