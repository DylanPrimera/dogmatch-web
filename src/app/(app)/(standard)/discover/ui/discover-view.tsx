import { ActiveDogSelector } from "@/components/dogs/active-dog-selector/active-dog-selector";
import type { PublicDog } from "@/interfaces/discovery";
import type { Dog } from "@/interfaces/dogs";
import { Deck } from "./deck";

interface DiscoverViewProps {
  dogs: Dog[];
  activeDog: Dog;
  initialDogs: PublicDog[];
  remaining: number;
  limit: number;
}

export function DiscoverView({ dogs, activeDog, initialDogs, remaining, limit }: DiscoverViewProps) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-3 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="sr-only lg:not-sr-only lg:text-[2.25rem] lg:font-bold lg:leading-none lg:tracking-[-0.03em]">Descubrir</h1>
        <ActiveDogSelector dogs={dogs} activeDogId={activeDog.id} />
      </div>
      <Deck
        key={activeDog.id}
        activeDog={{ id: activeDog.id, name: activeDog.name, breedName: activeDog.breed.name }}
        initialDogs={initialDogs}
        initialRemaining={remaining}
        limit={limit}
      />
    </div>
  );
}
