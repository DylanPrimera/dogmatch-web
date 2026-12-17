import type { DogPhoto, Sex } from "./dogs";
import type { MatchSummary } from "./matches";

export type DistanceBand = "LT_5" | "KM_5_10" | "KM_10_25" | "KM_25_50" | "GT_50";

export type VerificationKind = "VACCINATION_CARD" | "PEDIGREE";

export type SeenState = "LIKED" | "PASSED" | "MATCHED";

export type LikeSource = "DISCOVERY" | "SEARCH";

export interface PublicDog {
  id: string;
  name: string;
  breed: { slug: string; name: string; isMixed: boolean };
  sex: Sex;
  ageLabel: string;
  distanceBand: DistanceBand | null;
  municipalityName: string | null;
  bio: string | null;
  photos: DogPhoto[];
  verification: { kinds: VerificationKind[] } | null;
}

export interface SearchItem extends PublicDog {
  seenState: SeenState | null;
}

export interface SearchResult {
  items: SearchItem[];
  page: number;
  pageSize: number;
  total: number;
}

export interface LikeQuota {
  used: number;
  limit: number;
  remaining: number;
}

export interface LikeResult {
  matched: boolean;
  match?: MatchSummary;
  likesRemainingToday: number;
}
