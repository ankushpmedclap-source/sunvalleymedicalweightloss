export type CareProvider = {
  id: string;
  name: string;
  qualifications: string | null;
  specialty: string | null;
  profileHref: string | null;
  image: string | null;
  objectPosition: string;
};

export const careTeam: CareProvider[] = [
  {
    id: "dr-david-okonkwo",
    name: "Dr. David Okonkwo",
    qualifications: "MD, MBA, Board-Certified in Neurology",
    specialty: "Adult & Pediatric Neurologist",
    profileHref: "https://ongoweightloss.com/medical-team/dr-david-okonkwo/",
    image: "/images/care-team/dr-david.webp",
    objectPosition: "center 22%",
  },
  {
    id: "dr-zachary-kramer",
    name: "Dr. Zachary B. Kramer",
    qualifications: "MD, Board-Certified",
    specialty: "Emergency Medicine Physician",
    profileHref: "https://ongoweightloss.com/medical-team/dr-zachary-kramer/",
    image: "/images/care-team/dr-zachary.webp",
    objectPosition: "center 20%",
  },
  {
    id: "dr-gaurav-patel",
    name: "Dr. Gaurav K. Patel",
    qualifications: "MD, Board-Certified",
    specialty: "Family Medicine Physician",
    profileHref: "https://ongoweightloss.com/medical-team/dr-gaurav-patel/",
    image: "/images/care-team/dr-gaurav.webp",
    objectPosition: "center 18%",
  },
  {
    id: "dr-johnathan-miller",
    name: "Dr. Johnathan Chance Miller",
    qualifications: "MD, Telehealth Medical Evaluations",
    specialty: "General Practice Physician",
    profileHref: "https://ongoweightloss.com/medical-team/dr-johnathan-miller/",
    image: "/images/care-team/dr-johnathan.webp",
    objectPosition: "center 20%",
  },
  {
    id: "dr-benjamin-krasne",
    name: "Dr. Benjamin H. Krasne",
    qualifications: "MD, Board-Certified Anesthesiologist",
    specialty: "Weight Management & Metabolic Health",
    profileHref: "https://ongoweightloss.com/medical-team/dr-benjamin-krasne/",
    image: "/images/care-team/dr-benjamin.webp",
    objectPosition: "center 12%",
  },
];
