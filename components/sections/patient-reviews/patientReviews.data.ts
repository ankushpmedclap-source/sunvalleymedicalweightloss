export type ReviewColumn = "a" | "b";

export type PatientReview = {
  id: string;
  name: string;
  initials: string;
  text: string;
  profileUrl: string;
  reviewAge: string;
  isExcerpt: boolean;
  publicationApproved: boolean;
  column: ReviewColumn;
  order: number;
};

/**
 * Reviews collected from Google Maps. Wording is unchanged.
 * Reviews with a specific weight-loss outcome stay unpublished until
 * compliance approval. They are included only in development previews.
 */
const publishedReviews = [
  {
    id: "michael-parks",
    name: "Michael Parks",
    initials: "MP",
    text: "If you want a weight loss program that works; this is the one. After years of trying to lose weight and change eating habits, this program taught me more in 6 weeks than all the prior years had combined. With dedication on my part and …",
    profileUrl:
      "https://www.google.com/maps/contrib/101643523947968842417/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: true,
    publicationApproved: true,
    column: "a",
    order: 1,
  },
  {
    id: "layne-felton",
    name: "Layne Felton",
    initials: "LF",
    text: "This is a great program which can have a positive effect on not only your weight, but in helping you to change your eating habits by providing tools and encouragement that results in altering your food cravings. This proved to be paramount …",
    profileUrl:
      "https://www.google.com/maps/contrib/101397572310560323114/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: true,
    publicationApproved: true,
    column: "b",
    order: 2,
  },
  {
    id: "jamie-bennett",
    name: "Jamie Bennett",
    initials: "JB",
    text: "This program worked for me. It was challenging of course but great support. Give it a try.",
    profileUrl:
      "https://www.google.com/maps/contrib/115847415972002981788/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: false,
    publicationApproved: true,
    column: "a",
    order: 6,
  },
  {
    id: "benjamin-reynolds",
    name: "Benjamin Reynolds",
    initials: "BR",
    text: "Ryan is a true professional who gets you real results quick.",
    profileUrl:
      "https://www.google.com/maps/contrib/110161709582673591434/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: false,
    publicationApproved: true,
    column: "a",
    order: 7,
  },
] as const satisfies readonly PatientReview[];

const pendingReviews = [
  {
    id: "katherine-londos",
    name: "Katherine Londos",
    initials: "KL",
    text: "I lost 17 lbs in 6 weeks. It was so nice working with Ryan and Analia. They were very patient and answered all my questions. It was so nice to be able to share recipes with others that had done the diet. It was great to have everyone's support in that journey to a healthier life.",
    profileUrl:
      "https://www.google.com/maps/contrib/107008253182467077511/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: false,
    publicationApproved: false,
    column: "a",
    order: 3,
  },
  {
    id: "michael-nagro",
    name: "Michael Nagro",
    initials: "MN",
    text: "Their program helped me lose over 30 pounds, and I have kept it off for over a year now. You do need to be disciplined both during and after the program and change the way you eat.",
    profileUrl:
      "https://www.google.com/maps/contrib/111029158684685236313/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: false,
    publicationApproved: false,
    column: "b",
    order: 4,
  },
  {
    id: "clay-landon",
    name: "Clay Landon",
    initials: "CL",
    text: "Great program! Fantastic support and proven results - I lost 60 pounds with Sun Valley Medical Weight Loss.",
    profileUrl:
      "https://www.google.com/maps/contrib/109957446828357859962/reviews?hl=en-IN",
    reviewAge: "7 years ago",
    isExcerpt: false,
    publicationApproved: false,
    column: "b",
    order: 5,
  },
] as const satisfies readonly PatientReview[];

export const patientReviews = {
  id: "reviews",
  eyebrow: "Real people. Real experiences.",
  heading: "Every journey",
  headingAccent: "has a story.",
  description:
    "Explore experiences shared by people who have participated in Sun Valley's weight loss program.",
  disclosure:
    "These reviews describe individual experiences with Sun Valley's previous weight loss program. Individual experiences and results vary.",
  googleLabel: "Google Reviews",
  reviewSourceLabel: "Google",
  viewReviewsUrl: null as string | null,
};

function sortByOrder(reviews: readonly PatientReview[]) {
  return reviews.slice().sort((a, b) => a.order - b.order);
}

export function wallReviews(): PatientReview[] {
  if (process.env.NODE_ENV === "development") {
    return sortByOrder([...publishedReviews, ...pendingReviews]);
  }

  return sortByOrder(publishedReviews);
}

export function mobileReviews(): PatientReview[] {
  if (process.env.NODE_ENV === "development") {
    return [...publishedReviews, ...pendingReviews];
  }

  return [...publishedReviews];
}

export const mobilePreviewCount = 3;
