export const distanceOptions = [
  { value: "under-5", label: "Menos de 5 km" },
  { value: "5-10", label: "5–10 km" },
  { value: "10-25", label: "10–25 km" },
  { value: "25-50", label: "25–50 km" },
  { value: "over-50", label: "Más de 50 km" },
] as const;

export const searchAges = Array.from({ length: 15 }, (_, index) => index + 1);

export interface SearchFilters {
  breed: string;
  city: string;
  distance: string;
  ageMin: string;
  ageMax: string;
  verifiedOnly: boolean;
}

export const emptyFilters: SearchFilters = { breed: "", city: "", distance: "", ageMin: "", ageMax: "", verifiedOnly: false };

function validAge(value: string | null): string {
  if (!value || !/^\d+$/.test(value)) return "";
  const age = Number(value);
  return age >= 1 && age <= 15 ? String(age) : "";
}

export function filtersFromParams(params: URLSearchParams): SearchFilters {
  const distance = params.get("distance") ?? "";
  const city = params.get("city") ?? "";
  return {
    breed: params.get("breed") ?? "",
    city: /^\d{5}$/.test(city) ? city : "",
    distance: distanceOptions.some((option) => option.value === distance) ? distance : "",
    ageMin: validAge(params.get("ageMin")),
    ageMax: validAge(params.get("ageMax")),
    verifiedOnly: params.get("verifiedOnly") === "true",
  };
}

export function filtersToParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.breed) params.set("breed", filters.breed);
  if (filters.city) params.set("city", filters.city);
  if (filters.distance) params.set("distance", filters.distance);
  if (filters.ageMin) params.set("ageMin", filters.ageMin);
  if (filters.ageMax) params.set("ageMax", filters.ageMax);
  if (filters.verifiedOnly) params.set("verifiedOnly", "true");
  return params;
}
