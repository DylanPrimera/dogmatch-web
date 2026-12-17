"use client";

import { IconFileTypePdf, IconPhoto, IconTrash, IconUpload } from "@tabler/icons-react";
import { fileSizeLabel } from "@/utils/document-file";

interface DocumentPickerProps {
  id: string;
  file: File | null;
  large?: boolean;
  disabled?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
}

export function DocumentPicker({ id, file, large = false, disabled = false, onSelect, onRemove }: DocumentPickerProps) {
  if (file) {
    const FileIcon = file.type === "application/pdf" ? IconFileTypePdf : IconPhoto;
    return (
      <div className="flex items-center gap-3 rounded-xl border border-line bg-paper p-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
          <FileIcon className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold">{file.name}</p>
          <p className="text-[13px] text-ink-2">{fileSizeLabel(file.size)} · listo para enviar</p>
        </div>
        <button
          type="button"
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-ivory"
          aria-label="Quitar el documento"
          disabled={disabled}
          onClick={onRemove}
        >
          <IconTrash className="size-5" aria-hidden="true" />
        </button>
      </div>
    );
  }
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-line-strong bg-paper px-4 text-center hover:border-ink ${large ? "py-8" : "py-6"}`}
    >
      <IconUpload className={`${large ? "size-7" : "size-6"} text-accent-ink`} aria-hidden="true" />
      <span className={`${large ? "text-base" : "text-[15px]"} font-semibold text-ink`}>Elegir una foto o un PDF</span>
      <span className="text-[13px] text-ink-2">Hasta 10 MB</span>
      <input
        id={id}
        name="file"
        type="file"
        accept="image/*,application/pdf"
        className="sr-only"
        disabled={disabled}
        onChange={(event) => {
          const selected = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (selected) onSelect(selected);
        }}
      />
    </label>
  );
}
