export type LifestyleBenefit = {
  id: "health" | "simpler" | "support";
  title: string;
  description: string;
};

export const lifestyleStory = {
  id: "difference",
  eyebrow: "THE SUN VALLEY DIFFERENCE",
  heading: "Your life. Your pace.",
  headingAccent: "Your journey.",
  description:
    "Personalized medical care designed to fit your life, not the other way around.",
  portrait: {
    src: "/images/homepage/Confident Woman in Peach Activewear.webp",
    alt: "Woman in peach activewear standing with her hands on her hips.",
  },
  benefits: [
    {
      id: "health",
      title: "Your health. Your terms.",
      description:
        "Personalized treatment guided by licensed providers, from the comfort of your home.",
    },
    {
      id: "simpler",
      title: "Life made simpler.",
      description: "Self-pay care with medication delivered to your door, if prescribed.",
    },
    {
      id: "support",
      title: "With you at every step.",
      description:
        "Ongoing check-ins and provider-guided treatment adjustments when clinically appropriate.",
    },
  ] satisfies LifestyleBenefit[],
};
