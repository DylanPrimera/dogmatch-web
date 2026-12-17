"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { getMunicipalities } from "@/actions/breeds/get-municipalities";
import { Collapse } from "@/components/ui/collapse/collapse";
import { optionItemClass, optionsPanelClass } from "@/components/ui/combobox/combobox-classes";
import { ComboboxInput } from "@/components/ui/combobox/combobox-input";
import { Command, CommandItem, CommandList } from "@/components/ui/command";
import { FieldError, FieldHint } from "@/components/ui/field/field";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import type { Municipality } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";

interface MunicipalityComboboxProps {
  value: Municipality | null;
  onChange: (value: Municipality | null) => void;
  error?: string | null;
  showHint?: boolean;
}

function useDebounced(value: string, delay: number): string {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function label(municipality: Municipality): string {
  return `${municipality.name}, ${municipality.departmentName}`;
}

export function MunicipalityCombobox({ value, onChange, error, showHint = true }: MunicipalityComboboxProps) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(value ? label(value) : "");
  const [open, setOpen] = useState(false);
  const [listId, setListId] = useState<string>();
  const [activeCode, setActiveCode] = useState("");
  const query = useDebounced(text.trim(), 200);
  const enabled = open && query.length >= 2;
  const { data } = useQuery({
    queryKey: queryKeys.municipalities(query),
    queryFn: async () => {
      const result = await getMunicipalities(query);
      return result.ok ? result.data : [];
    },
    enabled,
  });
  const options = enabled ? (data ?? []) : [];
  const expanded = options.length > 0;
  const highlightedCode = options.some((option) => option.code === activeCode) ? activeCode : (options[0]?.code ?? "");

  function select(municipality: Municipality) {
    onChange(municipality);
    setText(label(municipality));
    setOpen(false);
  }

  return (
    <div>
      <label htmlFor="city" className="field-label">
        Ciudad o municipio
      </label>
      <Command shouldFilter={false} loop={false} value={highlightedCode} onValueChange={setActiveCode} className="size-auto overflow-visible rounded-none! bg-transparent p-0 text-ink">
        <Popover open={expanded} onOpenChange={setOpen}>
          <PopoverAnchor asChild>
            <div ref={anchorRef}>
              <ComboboxInput
                id="city"
                name="city"
                placeholder="Escribe tu municipio"
                value={text}
                expanded={expanded}
                listId={listId}
                invalid={Boolean(error)}
                describedBy="city-msg"
                onValueChange={(next) => {
                  setText(next);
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
            <CommandList ref={(node) => setListId(node?.id)} label="Municipios" className="max-h-80">
              {options.map((municipality, index) => (
                <CommandItem
                  key={municipality.code}
                  value={municipality.code}
                  onSelect={() => select(municipality)}
                  className={`${optionItemClass} justify-between gap-3 font-semibold ${index > 0 ? "border-t border-line" : ""}`}
                >
                  <span>{municipality.name}</span>
                  <span className="font-normal text-ink-2">{municipality.departmentName}</span>
                </CommandItem>
              ))}
            </CommandList>
          </PopoverContent>
        </Popover>
      </Command>
      <Collapse open={Boolean(error)}>{error ? <FieldError id="city-msg">{error}</FieldError> : null}</Collapse>
      <Collapse open={showHint && !expanded && !error}>
        <FieldHint>Catálogo de municipios de Colombia (DANE).</FieldHint>
      </Collapse>
    </div>
  );
}
