import type { DistanceBand, VerificationKind } from "@/interfaces/discovery";

const distanceLabels: Record<DistanceBand, string> = {
  LT_5: "A menos de 5 km",
  KM_5_10: "A 5–10 km",
  KM_10_25: "A 10–25 km",
  KM_25_50: "A 25–50 km",
  GT_50: "A más de 50 km",
};

export function distanceLabel(band: DistanceBand, fromViewer = false): string {
  return fromViewer ? `${distanceLabels[band]} de ti` : distanceLabels[band];
}

export function verificationLabel(kinds: VerificationKind[]): string {
  const vaccines = kinds.includes("VACCINATION_CARD");
  const pedigree = kinds.includes("PEDIGREE");
  if (vaccines && pedigree) return "Vacunas y pedigrí";
  return vaccines ? "Vacunas" : "Pedigrí";
}
