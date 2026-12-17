import { emptyFilters, filtersFromParams, filtersToParams } from "./search-filters";

describe("search filters", () => {
  it("reads the filters from the URL", () => {
    expect(filtersFromParams(new URLSearchParams("breed=beagle&city=13001&distance=5-10&ageMin=2&ageMax=6&verifiedOnly=true&page=3"))).toEqual({
      breed: "beagle",
      city: "13001",
      distance: "5-10",
      ageMin: "2",
      ageMax: "6",
      verifiedOnly: true,
    });
  });

  it("ignores unknown or invalid values", () => {
    expect(filtersFromParams(new URLSearchParams("distance=far&ageMin=40&verifiedOnly=yes"))).toEqual(emptyFilters);
  });

  it("writes only the active filters", () => {
    expect(filtersToParams({ ...emptyFilters, breed: "beagle", verifiedOnly: true }).toString()).toBe("breed=beagle&verifiedOnly=true");
  });
});
