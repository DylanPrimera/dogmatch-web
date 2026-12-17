"use client";

import { IconInfoCircle } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getMunicipalities } from "@/actions/breeds/get-municipalities";
import { Chip } from "@/components/ui/chip/chip";
import { Switch } from "@/components/ui/switch/switch";
import type { Breed } from "@/interfaces/dogs";
import { queryKeys } from "@/lib/query-keys";
import { createPageUrl } from "@/utils/create-page-url";
import { distanceOptions, emptyFilters, filtersToParams, searchAges, type SearchFilters } from "@/utils/search-filters";

interface FiltersProps {
  idPrefix: string;
  breeds: Breed[];
  initial: SearchFilters;
  cityLabel: string;
  hasLocation: boolean;
  onApplied?: () => void;
}

function municipalityLabel(municipality: { name: string; departmentName: string }): string {
  return `${municipality.name}, ${municipality.departmentName}`;
}

function ageOption(age: number): string {
  return age === 1 ? "1 año" : `${age} años`;
}

export function Filters({ idPrefix, breeds, initial, cityLabel, hasLocation, onApplied }: FiltersProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<SearchFilters>(hasLocation ? initial : { ...initial, distance: "" });
  const [cityText, setCityText] = useState(cityLabel);
  const term = cityText.trim();
  const { data: suggestions = [] } = useQuery({
    queryKey: queryKeys.municipalities(term),
    queryFn: async () => {
      const result = await getMunicipalities(term);
      return result.ok ? result.data : [];
    },
    enabled: term.length >= 2 && term !== cityLabel,
  });

  function update(changes: Partial<SearchFilters>) {
    setFilters((current) => ({ ...current, ...changes }));
  }

  function resolveCity(): string {
    if (term === "") return "";
    if (term === cityLabel) return initial.city;
    const exact = suggestions.find((municipality) => municipalityLabel(municipality) === term);
    return (exact ?? suggestions[0])?.code ?? "";
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const applied = { ...filters, city: resolveCity() };
    router.push(createPageUrl("/search", filtersToParams(applied), {}));
    onApplied?.();
  }

  function reset() {
    setFilters(emptyFilters);
    setCityText("");
  }

  const ids = {
    breed: `${idPrefix}-breed`,
    city: `${idPrefix}-city`,
    cities: `${idPrefix}-cities`,
    ageMin: `${idPrefix}-age-min`,
    ageMax: `${idPrefix}-age-max`,
    verified: `${idPrefix}-verified`,
    verifiedTitle: `${idPrefix}-verified-title`,
    verifiedHint: `${idPrefix}-verified-hint`,
  };

  return (
    <form className="grid gap-6" onSubmit={submit} onReset={reset}>
      <div>
        <label htmlFor={ids.breed} className="field-label">
          Raza
        </label>
        <select id={ids.breed} name="breed" className="field" value={filters.breed} onChange={(event) => update({ breed: event.target.value })}>
          <option value="">Todas las razas</option>
          {breeds.map((breed) => (
            <option key={breed.slug} value={breed.slug}>
              {breed.name}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[13px] leading-snug text-ink-2">Puedes dar me gusta a perros de otra raza.</p>
      </div>
      <div>
        <label htmlFor={ids.city} className="field-label">
          Ciudad
        </label>
        <input
          id={ids.city}
          name="city"
          type="search"
          list={ids.cities}
          className="field"
          placeholder="Cualquier municipio"
          value={cityText}
          onChange={(event) => setCityText(event.target.value)}
        />
        <datalist id={ids.cities}>
          {suggestions.map((municipality) => (
            <option key={municipality.code} value={municipalityLabel(municipality)}>
              {municipalityLabel(municipality)}
            </option>
          ))}
        </datalist>
      </div>
      <fieldset disabled={!hasLocation}>
        <legend className="field-label">Distancia</legend>
        <div className="flex flex-wrap gap-2">
          <Chip name="distance" value="any" checked={filters.distance === ""} onChange={() => update({ distance: "" })}>
            Cualquiera
          </Chip>
          {distanceOptions.map((option) => (
            <Chip
              key={option.value}
              name="distance"
              value={option.value}
              checked={filters.distance === option.value}
              onChange={() => update({ distance: option.value })}
            >
              {option.label}
            </Chip>
          ))}
        </div>
        {hasLocation ? null : (
          <p className="mt-2 flex gap-2 text-[13px] leading-snug text-ink">
            <IconInfoCircle className="mt-0.5 size-4 shrink-0 text-ink-2" aria-hidden="true" />
            Para filtrar por distancia, activa tu ubicación en tu perfil.
          </p>
        )}
      </fieldset>
      <fieldset>
        <legend className="field-label">Edad</legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={ids.ageMin} className="sr-only">
              Edad mínima
            </label>
            <select id={ids.ageMin} name="ageMin" className="field" value={filters.ageMin} onChange={(event) => update({ ageMin: event.target.value })}>
              <option value="">Desde</option>
              {searchAges.map((age) => (
                <option key={age} value={String(age)}>
                  {ageOption(age)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={ids.ageMax} className="sr-only">
              Edad máxima
            </label>
            <select id={ids.ageMax} name="ageMax" className="field" value={filters.ageMax} onChange={(event) => update({ ageMax: event.target.value })}>
              <option value="">Hasta</option>
              {searchAges.map((age) => (
                <option key={age} value={String(age)}>
                  {ageOption(age)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>
      <label htmlFor={ids.verified} className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line bg-paper px-4 py-3">
        <span>
          <span id={ids.verifiedTitle} className="block text-[15px] font-semibold">
            Solo verificados
          </span>
          <span id={ids.verifiedHint} className="block text-[13px] leading-snug text-ink-2">
            Con vacunas o pedigrí revisados.
          </span>
        </span>
        <Switch
          id={ids.verified}
          name="verifiedOnly"
          checked={filters.verifiedOnly}
          aria-labelledby={ids.verifiedTitle}
          aria-describedby={ids.verifiedHint}
          onChange={(event) => update({ verifiedOnly: event.target.checked })}
        />
      </label>
      <div className="sticky bottom-0 -mx-1 flex items-center gap-3 bg-card px-1 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 lg:static lg:pb-1">
        <button type="submit" className="btn btn-primary flex-1">
          Aplicar filtros
        </button>
        <button type="reset" className="btn btn-text">
          Limpiar
        </button>
      </div>
    </form>
  );
}
