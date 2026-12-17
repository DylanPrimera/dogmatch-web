"use client";

import { IconGenderFemale, IconGenderMale, IconLock, IconMapPin, IconPaw, IconPawOff } from "@tabler/icons-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { VerifiedBadge } from "@/components/dogs/verified-badge/verified-badge";
import { HeartPawIcon } from "@/components/ui/icons";
import type { SearchItem, SeenState } from "@/interfaces/discovery";
import { sexLabel } from "@/utils/dog-dates";
import { distanceLabel } from "@/utils/dog-labels";

interface SearchCardProps {
  dog: SearchItem;
  limitReached: boolean;
  liking: boolean;
  onLike: (dog: SearchItem) => void;
}

const markedButton = "btn btn-secondary btn-sm mt-3 w-full whitespace-nowrap px-2 text-[13px]";

const seenMarks: Record<SeenState, { icon: ReactNode; label: string }> = {
  LIKED: { icon: <IconPaw className="size-4 shrink-0" aria-hidden="true" />, label: "Ya le diste me gusta" },
  PASSED: { icon: <IconPawOff className="size-4 shrink-0" aria-hidden="true" />, label: "Ya lo pasaste" },
  MATCHED: { icon: <HeartPawIcon className="size-4 shrink-0" />, label: "Hicieron match" },
};

function LikeSlot({ dog, limitReached, liking, onLike }: SearchCardProps) {
  if (dog.seenState) {
    const mark = seenMarks[dog.seenState];
    return (
      <button type="button" className={markedButton} disabled aria-disabled="true">
        {mark.icon}
        {mark.label}
        <span className="sr-only">: {dog.name}</span>
      </button>
    );
  }
  if (limitReached) {
    return (
      <button type="button" className={markedButton} disabled aria-disabled="true">
        <IconLock className="size-4 shrink-0" aria-hidden="true" />
        Límite alcanzado<span className="sr-only"> de likes de hoy, para {dog.name}</span>
      </button>
    );
  }
  return (
    <button type="button" className="btn btn-primary btn-sm mt-3 w-full" disabled={liking} onClick={() => onLike(dog)}>
      <IconPaw className="size-4 shrink-0" aria-hidden="true" />
      Me gusta<span className="sr-only"> a {dog.name}</span>
    </button>
  );
}

export function SearchCard(props: SearchCardProps) {
  const { dog } = props;
  const SexIcon = dog.sex === "FEMALE" ? IconGenderFemale : IconGenderMale;
  const place = dog.distanceBand ? distanceLabel(dog.distanceBand) : dog.municipalityName;
  const cover = dog.photos[0];
  return (
    <li className="card search-card flex flex-col overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-line">
        {cover ? <Image src={cover.url} alt={`${dog.name}, ${dog.breed.name}`} width={480} height={600} unoptimized className="size-full object-cover" /> : null}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="text-lg font-bold leading-tight tracking-[-0.02em]">{dog.name}</h3>
        <p className="mt-0.5 text-sm text-ink-2">{dog.breed.name}</p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-ink">
          <SexIcon className="size-4 shrink-0 text-ink-2" aria-hidden="true" />
          {sexLabel(dog.sex)} · {dog.ageLabel}
        </p>
        {place ? (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink">
            <IconMapPin className="size-4 shrink-0 text-ink-2" aria-hidden="true" />
            {place}
          </p>
        ) : null}
        <div className="mt-2 min-h-7">{dog.verification ? <VerifiedBadge kinds={dog.verification.kinds} short /> : null}</div>
        <div className="mt-auto">
          <LikeSlot {...props} />
        </div>
      </div>
    </li>
  );
}
