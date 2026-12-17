import { render } from "@testing-library/react";
import type { SearchItem } from "@/interfaces/discovery";
import { seriousViolations } from "@/test/axe";
import { renderWithQuery } from "@/test/render-with-query";
import { emptyFilters } from "@/utils/search-filters";
import { Filters } from "./filters";
import { SearchCard } from "./search-card";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/actions/breeds/get-municipalities", () => ({ getMunicipalities: async () => ({ ok: true, data: [] }) }));

const item: SearchItem = {
  id: "max",
  name: "Max",
  breed: { slug: "golden-retriever", name: "Golden Retriever", isMixed: false },
  sex: "MALE",
  ageLabel: "2 años",
  distanceBand: "LT_5",
  municipalityName: "Cartagena de Indias",
  bio: null,
  photos: [{ id: "p1", url: "https://img.test/max.jpg", position: 0 }],
  verification: { kinds: ["PEDIGREE"] },
  seenState: null,
};

describe("Search accessibility", () => {
  it("has no serious violations in the filters, with or without location", async () => {
    const breeds = [{ slug: "beagle", name: "Beagle", restriction: "NONE", availability: "LAUNCH", isMixed: false }] as const;
    const withLocation = renderWithQuery(<Filters idPrefix="side" breeds={[...breeds]} initial={emptyFilters} cityLabel="" hasLocation />);
    expect(await seriousViolations(withLocation.container)).toEqual([]);
    withLocation.unmount();
    const withoutLocation = renderWithQuery(<Filters idPrefix="side" breeds={[...breeds]} initial={emptyFilters} cityLabel="" hasLocation={false} />);
    expect(await seriousViolations(withoutLocation.container)).toEqual([]);
  });

  it("has no serious violations in the result cards", async () => {
    const { container } = render(
      <ul>
        <SearchCard dog={item} limitReached={false} liking={false} onLike={vi.fn()} />
        <SearchCard dog={{ ...item, id: "toby", name: "Toby", seenState: "LIKED" }} limitReached liking={false} onLike={vi.fn()} />
      </ul>,
    );
    expect(await seriousViolations(container)).toEqual([]);
  });
});
