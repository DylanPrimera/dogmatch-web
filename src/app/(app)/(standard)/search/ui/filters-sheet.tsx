"use client";

import { IconX } from "@tabler/icons-react";
import { Sheet, SheetTitle } from "@/components/ui/sheet/sheet";
import type { Breed } from "@/interfaces/dogs";
import type { SearchFilters } from "@/utils/search-filters";
import { Filters } from "./filters";

interface FiltersSheetProps {
  open: boolean;
  onClose: () => void;
  breeds: Breed[];
  initial: SearchFilters;
  cityLabel: string;
  hasLocation: boolean;
}

export function FiltersSheet({ open, onClose, breeds, initial, cityLabel, hasLocation }: FiltersSheetProps) {
  return (
    <Sheet open={open} variant="sheet" className="pb-0 sm:pb-0" onClose={onClose}>
      <div className="mb-5 flex items-center justify-between">
        <SheetTitle className="text-xl font-bold tracking-[-0.02em]">
          Filtros
        </SheetTitle>
        <button type="button" className="flex size-11 items-center justify-center rounded-full hover:bg-ivory" aria-label="Cerrar filtros" onClick={onClose}>
          <IconX className="size-6 shrink-0" aria-hidden="true" />
        </button>
      </div>
      <Filters idPrefix="sheet" breeds={breeds} initial={initial} cityLabel={cityLabel} hasLocation={hasLocation} onApplied={onClose} />
    </Sheet>
  );
}
