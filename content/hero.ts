import { qualificationCta } from "@/config/cta";

/**
 * Hero copy. The rating values are provisional: update ratingLabel and
 * trustedText once verified clinic review metrics are approved.
 */
export const heroCopy = {
  headingLines: ["Weight loss care,", "guided by real doctors."],
  description:
    "Meet a licensed provider online, get a personalized GLP-1 plan if you qualify, and have support at every step, all from home.",
  cta: qualificationCta,
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
  socialProof: {
    ratingLabel: "4.9/5",
    trustedText: "Trusted by patients nationwide",
    avatars: [
      {
        src: "/images/homepage/Confident Woman in Peach Activewear.webp",
        objectPosition: "50% 6%",
        transformOrigin: "50% 10%",
        scale: 1.65,
      },
      {
        src: "/images/homepage/calculator-right-banner.webp",
        objectPosition: "58% 18%",
        transformOrigin: "58% 22%",
        scale: 1.55,
      },
      {
        src: "/images/homepage/hero-woman-orange.webp",
        objectPosition: "52% 24%",
        transformOrigin: "52% 27%",
        scale: 1.75,
      },
    ],
  },
  highlights: [
    {
      id: "provider",
      icon: "stethoscope",
      lead: "Online visits",
      rest: "with a licensed provider",
    },
    {
      id: "plan",
      icon: "clipboard",
      lead: "Semaglutide or tirzepatide",
      rest: "if it's right for you",
    },
    {
      id: "support",
      icon: "heart",
      lead: "Ongoing check-ins",
      rest: "and dose adjustments",
    },
  ],
  /**
   * "What you get" showcase. Deliberately not a process: the How It Works
   * section right below already explains the steps.
   */
  tiles: [
    {
      // Rotating physician carousel; doctors come from careTeam.data.ts.
      id: "care-team",
      tag: "Meet your physicians",
      tone: "photo",
    },
    {
      id: "treatments",
      tag: "Treatment options",
      title: "Compounded semaglutide & tirzepatide",
      tone: "champagne",
      images: [
        {
          src: "/images/medications/semaglutide-vial-clean.webp",
          alt: "Sun Valley compounded semaglutide vial",
          width: 580,
          height: 1290,
        },
        {
          src: "/images/medications/tirzepatide-vial-clean.webp",
          alt: "Sun Valley compounded tirzepatide vial",
          width: 596,
          height: 1345,
        },
      ],
    },
    {
      id: "lifestyle",
      tag: "The goal",
      title: "Habits and confidence that last",
      tone: "sage",
      images: [
        {
          src: "/images/homepage/hero-woman.webp",
          alt: "Smiling woman in a cream sweater looking ahead",
          width: 425,
          height: 843,
        },
      ],
    },
  ],
} as const;

export type HeroHighlightIcon = (typeof heroCopy.highlights)[number]["icon"];
