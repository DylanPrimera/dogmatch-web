import { createPageUrl } from "./create-page-url";

describe("createPageUrl", () => {
  it("adds and replaces parameters", () => {
    expect(createPageUrl("/search", new URLSearchParams("breed=beagle&page=2"), { page: 3 })).toBe("/search?breed=beagle&page=3");
  });

  it("drops empty values", () => {
    expect(createPageUrl("/search", new URLSearchParams("breed=beagle&page=2"), { breed: "", page: null })).toBe("/search");
  });
});
