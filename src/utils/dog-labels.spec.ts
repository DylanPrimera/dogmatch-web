import { distanceLabel, verificationLabel } from "./dog-labels";

describe("distanceLabel", () => {
  it.each([
    ["LT_5", "A menos de 5 km"],
    ["KM_5_10", "A 5–10 km"],
    ["KM_10_25", "A 10–25 km"],
    ["KM_25_50", "A 25–50 km"],
    ["GT_50", "A más de 50 km"],
  ] as const)("labels %s", (band, label) => {
    expect(distanceLabel(band)).toBe(label);
  });

  it("adds the viewer for the deck", () => {
    expect(distanceLabel("KM_5_10", true)).toBe("A 5–10 km de ti");
  });
});

describe("verificationLabel", () => {
  it("names the checked documents", () => {
    expect(verificationLabel(["VACCINATION_CARD"])).toBe("Vacunas");
    expect(verificationLabel(["PEDIGREE"])).toBe("Pedigrí");
    expect(verificationLabel(["VACCINATION_CARD", "PEDIGREE"])).toBe("Vacunas y pedigrí");
  });
});
