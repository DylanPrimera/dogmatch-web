"use client";

import { SearchCard } from "./search-card";
import type { SearchItem } from "@/interfaces/discovery";

interface ResultsGridProps {
  items: SearchItem[];
  limitReached: boolean;
  likingId: string | null;
  onLike: (dog: SearchItem) => void;
}

export function ResultsGrid({ items, limitReached, likingId, onLike }: ResultsGridProps) {
  return (
    <ul className="results-enter grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {items.map((dog) => (
        <SearchCard key={dog.id} dog={dog} limitReached={limitReached} liking={likingId === dog.id} onLike={onLike} />
      ))}
    </ul>
  );
}
