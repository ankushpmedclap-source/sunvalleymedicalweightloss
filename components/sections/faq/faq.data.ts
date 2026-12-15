export type FaqItem = {
  id: string;
  question: string;
  paragraphs: readonly string[];
};

export const faqContent = {
  id: "faq",
  eyebrow: "YOUR QUESTIONS, ANSWERED",
  headingLine1: "Frequently Asked",
  headingLine2: "Questions.",
  image: {
    src: "/images/homepage/faq-banner.jpg",
    alt: "Patient having a virtual medical weight loss consultation from home on a laptop.",
  },
  items: [
    {
      id: "how-it-works",
      question: "How does medical weight loss work?",
      paragraphs: [
        "Start with an online health assessment. A licensed provider reviews your medical history and determines whether medical weight loss treatment is appropriate for you.",
      ],
    },
    {
      id: "eligibility",
      question: "Am I eligible for treatment?",
      paragraphs: [
        "Eligibility is determined by a licensed provider based on your medical history, health assessment and individual circumstances.",
      ],
    },
    {
      id: "insurance",
      question: "Do I need health insurance?",
      paragraphs: [
        "Sun Valley Medical Weight Loss is designed as a self-pay program. Health insurance is not required.",
      ],
    },
    {
      id: "medications",
      question: "What medications are available?",
      paragraphs: [
        "Treatment options may include compounded semaglutide or compounded tirzepatide when clinically appropriate. Your provider determines the appropriate treatment plan.",
        "Compounded medications are not FDA-approved.",
      ],
    },
    {
      id: "delivery",
      question: "How will I receive my medication?",
      paragraphs: [
        "If prescribed, your medication is prepared and shipped through a partner pharmacy directly to your home.",
      ],
    },
    {
      id: "support",
      question: "Will I receive ongoing support?",
      paragraphs: [
        "The program includes ongoing provider-guided support, with treatment adjustments when clinically appropriate.",
      ],
    },
  ] satisfies readonly FaqItem[],
} as const;
