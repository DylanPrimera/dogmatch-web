"use client";

import { ButtonLink } from "@/components/ui/button/button";
import { DiscoverIcon, EmptySolidIcon, TrailLargeIcon } from "@/components/ui/icons";
import type { MatchSummary } from "@/interfaces/matches";
import { MatchListPane } from "./match-list-pane";
import { MatchRow } from "./match-row";
import { useMatches } from "./use-matches";

export function MatchesView({ initialMatches }: { initialMatches: MatchSummary[] }) {
  const matches = useMatches(initialMatches);
  const empty = matches.length === 0;

  return (
    <>
      <div className="lg:hidden">
        <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em]">Matches</h1>
        <p className="mt-2 text-[15px] text-ink-2">Perros con los que hubo me gusta de los dos lados. Toca uno para abrir el chat.</p>
        {empty ? (
          <div className="card mt-6 flex flex-col items-center px-6 py-12 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
              <EmptySolidIcon className="size-12 shrink-0" />
            </span>
            <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em]">Todavía no hay matches</h2>
            <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-ink-2">
              Cuando a otro dueño también le guste tu perro, el match aparece aquí y se abre el chat.
            </p>
            <span className="mt-6 text-accent-ink" aria-hidden="true">
              <TrailLargeIcon className="size-14 shrink-0" />
            </span>
            <ButtonLink href="/discover" className="mt-3">
              <DiscoverIcon className="size-5 shrink-0" />
              Ir a Descubrir
            </ButtonLink>
          </div>
        ) : (
          <ul className="card mt-6 divide-y divide-line overflow-hidden">
            {matches.map((match) => (
              <MatchRow key={match.id} match={match} />
            ))}
          </ul>
        )}
      </div>

      <div className="hidden min-h-0 flex-1 lg:grid lg:grid-cols-[23rem_minmax(0,1fr)] lg:gap-5">
        <MatchListPane matches={matches} />
        <section className="flex min-h-0 flex-col items-center justify-center rounded-2xl border border-line bg-card px-8 text-center" aria-labelledby="pick-title">
          <span className="flex size-20 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
            <EmptySolidIcon className="size-12 shrink-0" />
          </span>
          <h2 id="pick-title" className="mt-5 text-2xl font-bold tracking-[-0.02em]">
            {empty ? "Aquí se abrirán tus chats" : "Elige un match"}
          </h2>
          {empty ? null : (
            <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-ink-2">Aquí verás el chat con el dueño del perro que elijas en la lista.</p>
          )}
        </section>
      </div>
    </>
  );
}
