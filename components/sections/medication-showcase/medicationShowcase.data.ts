export type MedicationTone = "champagne" | "sage";

export type MedicationRecord = {
  id: "semaglutide" | "tirzepatide";
  badge: string;
  title: string;
  description: string;
  tone: MedicationTone;
  cap: "orange" | "olive";
  image: string | null;
  cta: {
    label: string;
    href: string | null;
  };
};

/**
 * Copy and visuals are ready for client and clinical review.
 * Medication images are independent layers. Null paths render placeholders.
 */
export const medicationShowcase = {
  eyebrow: "PERSONALIZED TREATMENT OPTIONS",
  headingLead: ["A", "treatment", "plan", "as"],
  headingAccent: ["unique", "as", "you."],
  description:
    "Explore provider-guided medical weight loss options tailored to your individual needs.",
  disclaimer:
    "Compounded medications are not FDA-approved. Treatment is subject to medical evaluation and provider approval.",
  logo: "/images/main-logo.png",
  layers: {
    pedestal: null as string | null,
    leaves: null as string | null,
    shadow: null as string | null,
    texture: null as string | null,
  },
  medications: [
    {
      id: "semaglutide",
      badge: "GLP-1",
      title: "Compounded Semaglutide",
      description:
        "A prescription treatment option that may help support appetite regulation and weight management.",
      tone: "champagne",
      cap: "orange",
      image: "/images/medications/semaglutide-vial-complete.webp",
      cta: { label: "Learn More", href: null },
    },
    {
      id: "tirzepatide",
      badge: "GIP + GLP-1",
      title: "Compounded Tirzepatide",
      description:
        "A dual-action prescription treatment option that may support appetite regulation and weight management.",
      tone: "sage",
      cap: "olive",
      image: "/images/medications/tirzepatide-vial-complete.webp",
      cta: { label: "Learn More", href: null },
    },
  ] satisfies MedicationRecord[],
};

export const missingMedicationAssets = [
  "/images/medications/stone-pedestal.webp",
  "/images/medications/botanical-leaves.webp",
  "/images/medications/botanical-shadow.webp",
  "/images/medications/background-texture.webp",
] as const;
