"use client";

import { IconAdjustmentsHorizontal, IconLock } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { likeDog } from "@/actions/discovery/like-dog";
import { ActiveDogSelector } from "@/components/dogs/active-dog-selector/active-dog-selector";
import { LikeCounter } from "@/components/dogs/like-counter/like-counter";
import { MatchSheet } from "@/components/matches/match-sheet/match-sheet";
import { EmptySolidIcon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/notice/notice";
import type { SearchItem, SearchResult } from "@/interfaces/discovery";
import type { Breed, Dog } from "@/interfaces/dogs";
import type { MatchSummary } from "@/interfaces/matches";
import { errorMessage } from "@/utils/error-messages";
import type { SearchFilters } from "@/utils/search-filters";
import { Filters } from "./filters";
import { FiltersSheet } from "./filters-sheet";
import { Pagination } from "./pagination";
import { ResultsGrid } from "./results-grid";

interface SearchViewProps {
  dogs: Dog[];
  activeDogId: string;
  result: SearchResult;
  remaining: number;
  limit: number;
  breeds: Breed[];
  filters: SearchFilters;
  query: string;
  cityLabel: string;
  hasLocation: boolean;
}

function resultsLabel(total: number): string {
  return total === 1 ? "1 perro" : `${total} perros`;
}

export function SearchView({ dogs, activeDogId, result, remaining: initialRemaining, limit, breeds, filters, query, cityLabel, hasLocation }: SearchViewProps) {
  const router = useRouter();
  const [items, setItems] = useState(result.items);
  const [remaining, setRemaining] = useState(initialRemaining);
  const [likingId, setLikingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [match, setMatch] = useState<MatchSummary | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const pages = Math.max(1, Math.ceil(result.total / result.pageSize));
  const limitReached = remaining <= 0;
  const filtersKey = JSON.stringify(filters);

  async function like(dog: SearchItem) {
    setError(null);
    setLikingId(dog.id);
    const response = await likeDog(activeDogId, dog.id, "SEARCH");
    setLikingId(null);
    if (!response.ok) {
      if (response.error.code === "LIKE_LIMIT_REACHED") setRemaining(0);
      else setError(errorMessage(response.error.code));
      return;
    }
    setRemaining(response.data.likesRemainingToday);
    const seenState = response.data.matched ? "MATCHED" : "LIKED";
    setItems((current) => current.map((item) => (item.id === dog.id ? { ...item, seenState } : item)));
    if (response.data.match) setMatch(response.data.match);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.25rem]">Buscar</h1>
          <p className="mt-2 text-[15px] text-ink-2">Primero los verificados, luego los más cercanos.</p>
        </div>
        <ActiveDogSelector dogs={dogs} activeDogId={activeDogId} />
      </div>

      <div className="mt-5 lg:mt-0 lg:grid lg:grid-cols-[17.5rem_1fr] lg:gap-10">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="card p-5">
            <h2 className="mb-5 text-lg font-bold tracking-[-0.02em]">Filtros</h2>
            <Filters key={filtersKey} idPrefix="side" breeds={breeds} initial={filters} cityLabel={cityLabel} hasLocation={hasLocation} />
          </div>
        </aside>

        <section aria-labelledby="results-title">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div>
              <h2 id="results-title" className="text-[15px] font-semibold text-ink">
                <span className="text-ink-2">Resultados:</span> <span>{resultsLabel(result.total)}</span>
              </h2>
              <LikeCounter remaining={remaining} limit={limit} compact />
            </div>
            <button type="button" className="btn btn-secondary btn-sm lg:hidden" onClick={() => setSheetOpen(true)}>
              <IconAdjustmentsHorizontal className="size-[18px] shrink-0" aria-hidden="true" />
              Filtros
            </button>
          </div>
          {limitReached ? (
            <p className="mb-4 flex items-start gap-3 rounded-xl bg-ivory px-4 py-3 text-[15px] leading-snug text-ink">
              <IconLock className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
              <span>
                <span className="font-semibold">Llegaste al límite de 50 likes de hoy entre todos tus perros.</span> Puedes seguir viendo perros,
                pero no dar me gusta.
              </span>
            </p>
          ) : null}
          {error ? (
            <Notice tone="error" className="mb-4">
              {error}
            </Notice>
          ) : null}
          {items.length > 0 ? (
            <>
              <ResultsGrid items={items} limitReached={limitReached} likingId={likingId} onLike={like} />
              {pages > 1 ? <Pagination page={result.page} pages={pages} query={query} /> : null}
            </>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-line bg-card px-6 py-12 text-center lg:py-16">
              <span className="flex size-20 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                <EmptySolidIcon className="size-12 shrink-0" />
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em]">Ningún perro con estos filtros</h3>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">
                Prueba con otra ciudad, más distancia o un rango de edad más amplio.
              </p>
              <button type="button" className="btn btn-secondary mt-6" onClick={() => router.push("/search")}>
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      </div>

      <FiltersSheet
        key={filtersKey}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        breeds={breeds}
        initial={filters}
        cityLabel={cityLabel}
        hasLocation={hasLocation}
      />
      <MatchSheet match={match} onClose={() => setMatch(null)} />
    </div>
  );
}
