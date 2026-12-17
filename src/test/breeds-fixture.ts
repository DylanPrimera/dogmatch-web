import type { Breed } from "@/interfaces/dogs";

export const breedsFixture: Breed[] = [
  { slug: "golden-retriever", name: "Golden Retriever", restriction: "NONE", availability: "LAUNCH", isMixed: false },
  { slug: "labrador-retriever", name: "Labrador Retriever", restriction: "NONE", availability: "LAUNCH", isMixed: false },
  { slug: "beagle", name: "Beagle", restriction: "NONE", availability: "LAUNCH", isMixed: false },
  { slug: "american-bully", name: "American Bully", restriction: "REQUIRES_VERIFICATION", availability: "LAUNCH", isMixed: false },
  { slug: "mestizo", name: "Mestizo", restriction: "NONE", availability: "LAUNCH", isMixed: true },
  { slug: "akita", name: "Akita", restriction: "NONE", availability: "NOT_LAUNCHED", isMixed: false },
  { slug: "akita-americano", name: "Akita Americano", restriction: "NONE", availability: "NOT_LAUNCHED", isMixed: false },
  { slug: "pit-bull-terrier", name: "Pit Bull Terrier", restriction: "PROHIBITED", availability: "BLOCKED", isMixed: false },
  {
    slug: "american-pit-bull-terrier",
    name: "American Pit Bull Terrier",
    restriction: "PROHIBITED",
    availability: "BLOCKED",
    isMixed: false,
  },
];
