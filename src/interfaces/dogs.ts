import type { VerificationKind } from "./discovery";

export type Sex = "MALE" | "FEMALE";

export type BreedRestriction = "NONE" | "PROHIBITED" | "REQUIRES_VERIFICATION";

export type BreedAvailability = "LAUNCH" | "NOT_LAUNCHED" | "BLOCKED";

export type LockableDogField = "breedId" | "sex" | "birthDate";

export interface Breed {
  slug: string;
  name: string;
  restriction: BreedRestriction;
  availability: BreedAvailability;
  isMixed: boolean;
}

export interface DogPhoto {
  id: string;
  url: string;
  position: number;
}

export interface DogVerification {
  verified: boolean;
  kinds: VerificationKind[];
  inReview: boolean;
}

export interface Dog {
  id: string;
  name: string;
  breed: Breed;
  sex: Sex;
  birthDate: string;
  bio: string | null;
  ageLabel: string;
  isComplete: boolean;
  isOldEnough: boolean;
  lockedFields: LockableDogField[];
  verification: DogVerification;
  isActive: boolean;
  photos: DogPhoto[];
}

export interface CreateDogInput {
  name: string;
  breedSlug: string;
  sex: Sex;
  birthDate: string;
  bio?: string;
  photoUploadIds: string[];
}

export interface UpdateDogInput {
  name?: string;
  breedSlug?: string;
  sex?: Sex;
  birthDate?: string;
  bio?: string | null;
}
