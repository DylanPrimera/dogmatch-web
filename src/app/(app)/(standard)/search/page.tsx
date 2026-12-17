import type { Metadata } from "next";
import { getBreeds } from "@/actions/breeds/get-breeds";
import { getMunicipality } from "@/actions/breeds/get-municipality";
import { getLikeQuota } from "@/actions/discovery/get-like-quota";
import { getMyDogs } from "@/actions/dogs/get-my-dogs";
import { searchDogs } from "@/actions/search/search-dogs";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { requireMe } from "@/lib/require-me";
import { filtersFromParams, filtersToParams } from "@/utils/search-filters";
import { SearchView } from "./ui/search-view";

export const metadata: Metadata = { title: "Buscar" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function toUrlParams(raw: Record<string, string | string[] | undefined>): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "string") params.set(key, value);
  }
  return params;
}

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const params = toUrlParams(await searchParams);
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  const parsed = filtersFromParams(params);
  const filters = me.hasLocation ? parsed : { ...parsed, distance: "" };
  const page = Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1);
  const query = filtersToParams(filters);
  if (page > 1) query.set("page", String(page));
  const [dogs, quota, result, breeds, city] = await Promise.all([
    getMyDogs(),
    getLikeQuota(),
    searchDogs(query.toString()),
    getBreeds(),
    filters.city ? getMunicipality(filters.city) : Promise.resolve(null),
  ]);
  if (!dogs.ok) return <ApiErrorPanel error={dogs.error} />;
  if (!quota.ok) return <ApiErrorPanel error={quota.error} />;
  if (!result.ok) return <ApiErrorPanel error={result.error} />;
  if (!breeds.ok) return <ApiErrorPanel error={breeds.error} />;
  const activeDogId = me.activeDogId ?? dogs.data[0]?.id ?? "";
  const cityLabel = city?.ok ? `${city.data.name}, ${city.data.departmentName}` : "";
  return (
    <SearchView
      key={`${activeDogId}:${query.toString()}`}
      dogs={dogs.data}
      activeDogId={activeDogId}
      result={result.data}
      remaining={quota.data.remaining}
      limit={quota.data.limit}
      breeds={breeds.data.filter((breed) => breed.availability === "LAUNCH")}
      filters={filters}
      query={filtersToParams(filters).toString()}
      cityLabel={cityLabel}
      hasLocation={me.hasLocation}
    />
  );
}
