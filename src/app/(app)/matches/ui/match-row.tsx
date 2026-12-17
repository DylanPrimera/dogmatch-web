import Link from "next/link";
import { MatchAvatars } from "@/components/matches/match-avatars/match-avatars";
import type { MatchSummary } from "@/interfaces/matches";
import { matchTimeLabel } from "@/utils/match-time";

export const firstMessagePrompt = "Hicieron match. Escribe el primer mensaje.";

interface MatchRowProps {
  match: MatchSummary;
  current?: boolean;
}

export function MatchRow({ match, current = false }: MatchRowProps) {
  const time = matchTimeLabel(match.lastMessage?.createdAt ?? match.createdAt);
  return (
    <li>
      <Link
        href={`/matches/${match.id}`}
        className="match-row flex items-center gap-4 px-4 py-4 text-ink no-underline transition-colors hover:bg-ivory/60 sm:px-5"
        aria-current={current ? "true" : undefined}
      >
        <MatchAvatars myPhotoUrl={match.myDog.photoUrl} otherPhotoUrl={match.otherDog.photoUrl} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[1.0625rem] font-bold tracking-[-0.02em]">
              {match.myDog.name} y {match.otherDog.name}
            </span>
            <span className="shrink-0 text-[13px] text-ink-2" suppressHydrationWarning>
              {time}
            </span>
          </span>
          <span className="block truncate text-sm text-ink-2">
            {match.otherOwnerLabel} · {match.otherDog.breedName}
          </span>
          <span className="mt-0.5 block truncate text-[15px] text-ink">{match.lastMessage?.body ?? firstMessagePrompt}</span>
        </span>
      </Link>
    </li>
  );
}
