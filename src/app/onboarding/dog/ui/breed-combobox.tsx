"use client";

import { IconBan, IconClock } from "@tabler/icons-react";
import { useRef, useState } from "react";
import { Collapse } from "@/components/ui/collapse/collapse";
import { optionItemClass, optionsPanelClass } from "@/components/ui/combobox/combobox-classes";
import { ComboboxInput } from "@/components/ui/combobox/combobox-input";
import { Command, CommandItem, CommandList } from "@/components/ui/command";
import { FieldError, FieldHint } from "@/components/ui/field/field";
import { Notice } from "@/components/ui/notice/notice";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import type { Breed } from "@/interfaces/dogs";

export type BreedSearchStatus = "idle" | "searching" | "selected" | "blocked" | "notLaunched";

const maxVisibleBreeds = 6;

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function isBreedBlocked(breed: Breed): boolean {
  return breed.availability === "BLOCKED" || breed.restriction === "PROHIBITED";
}

export function isBreedSelectable(breed: Breed): boolean {
  return breed.availability === "LAUNCH" && breed.restriction !== "PROHIBITED";
}

export function matchingBreeds(breeds: Breed[], text: string): Breed[] {
  const query = normalize(text);
  const matches = query ? breeds.filter((breed) => normalize(breed.name).includes(query)) : breeds;
  return matches.slice(0, maxVisibleBreeds);
}

export function breedSearchStatus(breeds: Breed[], text: string, selected: Breed | null): BreedSearchStatus {
  if (selected) return "selected";
  if (!normalize(text)) return "idle";
  const matches = matchingBreeds(breeds, text);
  if (matches.length === 0 || matches.some(isBreedSelectable)) return "searching";
  return matches.some(isBreedBlocked) ? "blocked" : "notLaunched";
}

interface BreedComboboxProps {
  breeds: Breed[];
  text: string;
  value: Breed | null;
  onTextChange: (text: string) => void;
  onChange: (breed: Breed | null) => void;
  missing: boolean;
}

export function BreedCombobox({ breeds, text, value, onTextChange, onChange, missing }: BreedComboboxProps) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [listId, setListId] = useState<string>();
  const [activeSlug, setActiveSlug] = useState("");
  const status = breedSearchStatus(breeds, text, value);
  const options = matchingBreeds(breeds, text);
  const unavailable = status === "blocked" || status === "notLaunched";
  const listVisible = open && !value && options.length > 0;
  const selectableSlugs = options.filter(isBreedSelectable).map((breed) => breed.slug);
  const highlightedSlug = selectableSlugs.includes(activeSlug) ? activeSlug : (selectableSlugs[0] ?? "");
  const invalid = status === "blocked" || (missing && !value);
  const notice =
    value?.isMixed === true
      ? "Los mestizos forman su propia categoría: solo verás otros mestizos."
      : value?.restriction === "REQUIRES_VERIFICATION"
        ? "Esta raza solo aparece en Descubrir y Buscar si el perro está verificado. Puedes subir el documento en el último paso."
        : null;

  function select(breed: Breed) {
    if (!isBreedSelectable(breed)) return;
    onChange(breed);
    onTextChange(breed.name);
    setOpen(false);
  }

  return (
    <div>
      <label htmlFor="dog-breed" className="field-label">
        Raza
      </label>
      <Command shouldFilter={false} loop={false} value={highlightedSlug} onValueChange={setActiveSlug} className="size-auto overflow-visible rounded-none! bg-transparent p-0 text-ink">
        <Popover open={listVisible} onOpenChange={setOpen}>
          <PopoverAnchor asChild>
            <div ref={anchorRef}>
              <ComboboxInput
                id="dog-breed"
                name="breed"
                placeholder="Busca la raza"
                value={text}
                expanded={listVisible}
                listId={listId}
                invalid={invalid}
                describedBy="breed-msg"
                openOnFocus
                onValueChange={(next) => {
                  onTextChange(next);
                  if (value) onChange(null);
                }}
                onOpen={() => setOpen(true)}
                onClose={() => setOpen(false)}
              />
            </div>
          </PopoverAnchor>
          <PopoverContent
            align="start"
            sideOffset={8}
            className={optionsPanelClass}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              if (event.target instanceof Node && anchorRef.current?.contains(event.target)) event.preventDefault();
            }}
            onMouseDown={(event) => event.preventDefault()}
          >
            <CommandList ref={(node) => setListId(node?.id)} label={unavailable ? "Razas" : "Razas de lanzamiento"} className="max-h-80">
              {options.map((breed, index) => {
                const selectable = isBreedSelectable(breed);
                const border = index > 0 ? "border-t border-line" : "";
                return (
                  <CommandItem
                    key={breed.slug}
                    value={breed.slug}
                    disabled={!selectable}
                    onSelect={() => select(breed)}
                    className={`${optionItemClass} ${border} ${selectable ? "" : "justify-between text-ink-2 data-[disabled=true]:opacity-100"}`}
                  >
                    <span className={selectable ? "" : "font-semibold"}>{breed.name}</span>
                    {selectable ? null : isBreedBlocked(breed) ? (
                      <span className="badge badge-rejected">
                        <IconBan className="size-4 shrink-0" aria-hidden="true" />
                        No permitida
                      </span>
                    ) : (
                      <span className="badge badge-pending">
                        <IconClock className="size-4 shrink-0" aria-hidden="true" />
                        Aún no disponible
                      </span>
                    )}
                  </CommandItem>
                );
              })}
            </CommandList>
          </PopoverContent>
        </Popover>
      </Command>
      <Collapse open={status === "blocked"}>
        <FieldError id="breed-msg">
          Esta raza no está permitida en DogMatch (artículo 132 del Código de Policía). No se puede crear el perfil.
        </FieldError>
      </Collapse>
      {status !== "blocked" && missing && !value ? (
        <FieldError id="breed-msg">Elige una raza de la lista.</FieldError>
      ) : null}
      <Collapse open={status === "notLaunched"}>
        <div className="pt-2">
          <Notice>
            Esta raza todavía no está disponible. Empezamos con unas pocas razas populares y mestizos.
          </Notice>
        </div>
      </Collapse>
      <Collapse open={Boolean(notice)}>
        <div className="pt-2">
          <Notice>{notice}</Notice>
        </div>
      </Collapse>
      {!unavailable && !notice ? <FieldHint>Solo razas de la lista de lanzamiento, y mestizo.</FieldHint> : null}
    </div>
  );
}
