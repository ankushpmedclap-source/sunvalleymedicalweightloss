export type FinalPortrait = {
  id: string;
  name: string;
  image: string;
  objectPosition: string;
  tone: "lavender" | "blue" | "yellow";
  side: "left" | "right";
  depth: "outer" | "inner";
};

export const finalPortraits: FinalPortrait[] = [
  {
    id: "dr-benjamin-krasne",
    name: "Dr. Benjamin H. Krasne",
    image: "/images/care-team/dr-benjamin.webp",
    objectPosition: "center bottom",
    tone: "lavender",
    side: "left",
    depth: "outer",
  },
  {
    id: "dr-gaurav-patel",
    name: "Dr. Gaurav K. Patel",
    image: "/images/care-team/dr-gaurav.webp",
    objectPosition: "center bottom",
    tone: "blue",
    side: "left",
    depth: "inner",
  },
  {
    id: "dr-johnathan-miller",
    name: "Dr. Johnathan Chance Miller",
    image: "/images/care-team/dr-johnathan.webp",
    objectPosition: "center bottom",
    tone: "yellow",
    side: "right",
    depth: "inner",
  },
  {
    id: "dr-zachary-kramer",
    name: "Dr. Zachary B. Kramer",
    image: "/images/care-team/dr-zachary.webp",
    objectPosition: "center bottom",
    tone: "lavender",
    side: "right",
    depth: "outer",
  },
];
