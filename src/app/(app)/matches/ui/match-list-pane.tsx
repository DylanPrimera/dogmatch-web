import { ButtonLink } from "@/components/ui/button/button";
import { DiscoverIcon, EmptySolidIcon } from "@/components/ui/icons";
import type { MatchSummary } from "@/interfaces/matches";
import { MatchRow } from "./match-row";

export function MatchListPane({ matches, currentId }: { matches: MatchSummary[]; currentId?: string }) {
  return (
    <aside className="hidden min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card lg:flex" aria-label="Lista de matches">
      <div className="border-b border-line px-5 py-4">
        <h1 className="text-2xl font-bold leading-none tracking-[-0.03em]">Matches</h1>
        <p className="mt-1.5 text-sm text-ink-2">Perros con los que hubo me gusta de los dos lados.</p>
      </div>
      {matches.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
            <EmptySolidIcon className="size-12 shrink-0" />
          </span>
          <h2 className="mt-4 text-lg font-bold tracking-[-0.02em]">Todavía no hay matches</h2>
          <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-ink-2">Cuando a otro dueño también le guste tu perro, aparece aquí.</p>
          <ButtonLink href="/discover" small className="mt-5">
            <DiscoverIcon className="size-[18px] shrink-0" />
            Ir a Descubrir
          </ButtonLink>
        </div>
      ) : (
        <ul className="match-list-enter min-h-0 flex-1 divide-y divide-line overflow-y-auto">
          {matches.map((match) => (
            <MatchRow key={match.id} match={match} current={match.id === currentId} />
          ))}
        </ul>
      )}
    </aside>
  );
}
