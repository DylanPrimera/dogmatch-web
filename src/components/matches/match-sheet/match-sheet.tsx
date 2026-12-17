"use client";

import { MatchAvatars } from "@/components/matches/match-avatars/match-avatars";
import { Button, ButtonLink } from "@/components/ui/button/button";
import { Sheet, SheetTitle } from "@/components/ui/sheet/sheet";
import type { MatchSummary } from "@/interfaces/matches";

interface MatchSheetProps {
  match: MatchSummary | null;
  onClose: () => void;
}

export function MatchSheet({ match, onClose }: MatchSheetProps) {
  return (
    <Sheet open={match !== null} onClose={onClose}>
      {match ? (
        <div className="text-center">
          <MatchAvatars myPhotoUrl={match.myDog.photoUrl} otherPhotoUrl={match.otherDog.photoUrl} size="sheet" />
          <SheetTitle className="mt-5 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">
            {match.myDog.name} y {match.otherDog.name} hicieron match
          </SheetTitle>
          <p className="mx-auto mt-2 max-w-[32ch] text-base leading-relaxed text-ink-2">
            Ya pueden hablar por el chat de la app. También te avisamos por correo.
          </p>
          <div className="mt-6 grid gap-3">
            <ButtonLink href={`/matches/${match.id}`}>Ir al chat</ButtonLink>
            <Button variant="secondary" onClick={onClose}>
              Seguir descubriendo
            </Button>
          </div>
        </div>
      ) : null}
    </Sheet>
  );
}
