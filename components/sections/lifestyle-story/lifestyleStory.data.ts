export type LifestyleBenefit = {
  id:
    | "health"
    | "providers"
    | "consultations"
    | "treatments"
    | "pricing"
    | "support";
  title: string;
  description: string;
};

export const lifestyleStory = {
  id: "difference",
  eyebrow: "WHY CHOOSE SUN VALLEY?",
  heading: "Weight Loss Care That Starts With",
  headingAccent: "Understanding You",
  description:
    "Sun Valley pairs convenient telehealth with individualized medical evaluations to make weight management approachable.",
  portrait: {
    src: "/images/homepage/Confident Woman in Peach Activewear.webp",
    alt: "Woman in peach activewear standing with her hands on her hips.",
  },
  benefits: [
    {
      id: "health",
      title: "Care Around Your Health",
      description:
        "Your medical history, goals, and needs guide options suited to you.",
    },
    {
      id: "providers",
      title: "Licensed Providers",
      description:
        "Connect with a licensed provider to evaluate your health and appropriate options.",
    },
    {
      id: "consultations",
      title: "Online Consultations",
      description:
        "Discuss your weight goals via telehealth from home, with no clinic trip.",
    },
    {
      id: "treatments",
      title: "Treatment Options",
      description:
        "Learn about compounded semaglutide and compounded tirzepatide with your provider.",
    },
    {
      id: "pricing",
      title: "Transparent Pricing",
      description:
        "Understand consultation and potential treatment costs clearly before moving forward.",
    },
    {
      id: "support",
      title: "Ongoing Care Support",
      description:
        "Follow-up visits let you discuss your experience, questions, and concerns.",
    },
  ] satisfies LifestyleBenefit[],
};
