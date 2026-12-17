"use client";

import { IconSearch } from "@tabler/icons-react";
import { useCommandState } from "cmdk";
import type { KeyboardEvent } from "react";

interface ComboboxInputProps {
  id: string;
  name: string;
  placeholder: string;
  value: string;
  expanded: boolean;
  listId?: string;
  invalid: boolean;
  describedBy: string;
  onValueChange: (value: string) => void;
  onOpen: () => void;
  onClose: () => void;
  openOnFocus?: boolean;
}

const caretKeys = new Set(["Home", "End"]);

export function ComboboxInput({
  id,
  name,
  placeholder,
  value,
  expanded,
  listId,
  invalid,
  describedBy,
  onValueChange,
  onOpen,
  onClose,
  openOnFocus = false,
}: ComboboxInputProps) {
  const selectedItemId = useCommandState((state) => state.selectedItemId);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (!expanded || caretKeys.has(event.key)) event.stopPropagation();
  }

  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-2">
        <IconSearch className="size-5" aria-hidden="true" />
      </span>
      <input
        id={id}
        name={name}
        type="text"
        role="combobox"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={expanded ? selectedItemId : undefined}
        autoComplete="off"
        className="field pl-12"
        placeholder={placeholder}
        value={value}
        onChange={(event) => {
          onValueChange(event.target.value);
          onOpen();
        }}
        onFocus={openOnFocus ? onOpen : undefined}
        onBlur={onClose}
        onKeyDown={handleKeyDown}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={invalid ? describedBy : undefined}
      />
    </div>
  );
}
