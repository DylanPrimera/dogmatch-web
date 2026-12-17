"use client";

import { IconAlertCircle, IconPlus, IconX } from "@tabler/icons-react";
import Image from "next/image";
import { acceptedPhotoTypes } from "@/utils/photo-format";
import type { ChangeEvent } from "react";

export interface GridPhoto {
  key: string;
  url: string;
  alt: string;
}

export interface GridFailure {
  key: string;
  sizeLabel: string;
}

interface PhotoGridProps {
  photos: GridPhoto[];
  failures: GridFailure[];
  addTiles: number;
  removeButtonClassName: string;
  showPrincipal: boolean;
  multipleFirst: boolean;
  disabled?: boolean;
  onAdd: (files: File[]) => void;
  onRemove: (key: string) => void;
}

const addTileClass =
  "flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong bg-paper text-center text-[13px] font-semibold text-ink hover:border-ink";

export function PhotoGrid({
  photos,
  failures,
  addTiles,
  removeButtonClassName,
  showPrincipal,
  multipleFirst,
  disabled,
  onAdd,
  onRemove,
}: PhotoGridProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length > 0) onAdd(files);
  }

  return (
    <ul className="grid grid-cols-3 gap-3">
      {photos.map((photo, index) => (
        <li key={photo.key} className="relative aspect-square overflow-hidden rounded-xl bg-line">
          <Image src={photo.url} alt={photo.alt} width={320} height={320} unoptimized className="size-full object-cover" />
          {showPrincipal && index === 0 ? (
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-on-accent">
              Principal
            </span>
          ) : null}
          <button
            type="button"
            className={`absolute right-1.5 top-1.5 flex items-center justify-center rounded-full bg-card text-ink ${removeButtonClassName}`}
            aria-label={`Quitar la foto ${index + 1}`}
            disabled={disabled}
            onClick={() => onRemove(photo.key)}
          >
            <IconX className="size-4" aria-hidden="true" />
          </button>
        </li>
      ))}
      {failures.map((failure) => (
        <li
          key={failure.key}
          className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-accent-hover bg-accent-soft p-2 text-center text-[12px] font-semibold leading-tight text-accent-hover"
        >
          <IconAlertCircle className="size-6" aria-hidden="true" />
          No se subió
          <span className="font-normal">{failure.sizeLabel}</span>
        </li>
      ))}
      {Array.from({ length: addTiles }, (_, index) => (
        <li key={`add-${index}`}>
          <label className={addTileClass}>
            <IconPlus className="size-5" aria-hidden="true" />
            Agregar
            <input
              type="file"
              accept={acceptedPhotoTypes}
              multiple={index === 0 && multipleFirst}
              className="sr-only"
              disabled={disabled}
              onChange={handleChange}
            />
          </label>
        </li>
      ))}
    </ul>
  );
}
