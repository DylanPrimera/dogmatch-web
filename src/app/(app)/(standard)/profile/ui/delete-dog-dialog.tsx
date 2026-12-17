"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import { deleteDog } from "@/actions/dogs/delete-dog";
import { Notice } from "@/components/ui/notice/notice";
import { Sheet } from "@/components/ui/sheet/sheet";
import type { Dog } from "@/interfaces/dogs";
import { errorMessage } from "@/utils/error-messages";

interface DeleteDogDialogProps {
  dog: Dog;
  dogs: Dog[];
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteDogDialog({ dog, dogs, onClose, onDeleted }: DeleteDogDialogProps) {
  const [nextActiveDogId, setNextActiveDogId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const others = dogs.filter((candidate) => candidate.id !== dog.id);
  const needsChoice = dog.isActive && others.length >= 2;
  const autoActive = dog.isActive && others.length === 1 ? others[0] : null;

  const mutation = useMutation({
    mutationFn: () => deleteDog(dog.id, needsChoice ? (nextActiveDogId ?? undefined) : undefined),
    onSuccess: (result) => {
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      onDeleted();
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  return (
    <Sheet open title={`¿Eliminar a ${dog.name}?`} onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Se borran su perfil, sus fotos, sus documentos de verificación, sus likes (los que dio y los que recibió), sus matches
        y sus chats. Desaparece de Descubrir y Buscar. Si hay un reporte abierto sobre {dog.name}, los mensajes y documentos
        de esa conversación se conservan hasta resolverlo y luego se borran. Esta acción no se puede deshacer.
      </p>
      {error ? (
        <Notice tone="error" className="mt-3">
          {error}
        </Notice>
      ) : null}
      {autoActive ? (
        <Notice className="mt-3">{autoActive.name} es tu único otro perro, así que quedará como perro activo.</Notice>
      ) : null}
      {needsChoice ? (
        <fieldset className="mt-4">
          <legend className="field-label">{dog.name} es tu perro activo. Elige cuál quedará activo</legend>
          <div className="grid gap-2">
            {others.map((other) => (
              <label key={other.id} className="consent">
                <input
                  type="radio"
                  name="newActiveDog"
                  value={other.id}
                  aria-labelledby={`next-active-${other.id}`}
                  aria-describedby={`next-active-${other.id}-breed`}
                  checked={nextActiveDogId === other.id}
                  onChange={() => setNextActiveDogId(other.id)}
                />
                <span className="flex items-center gap-3">
                  <span className="size-10 shrink-0 overflow-hidden rounded-full bg-line">
                    {other.photos[0] ? (
                      <Image
                        src={other.photos[0].url}
                        alt=""
                        width={80}
                        height={80}
                        unoptimized
                        className="size-full object-cover"
                      />
                    ) : null}
                  </span>
                  <span>
                    <span id={`next-active-${other.id}`} className="block font-semibold">
                      {other.name}
                    </span>
                    <span id={`next-active-${other.id}-breed`} className="block text-sm text-ink-2">
                      {other.breed.name}
                    </span>
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <button
          type="button"
          className="btn btn-primary"
          disabled={(needsChoice && !nextActiveDogId) || mutation.isPending}
          onClick={() => {
            setError(null);
            mutation.mutate();
          }}
        >
          Eliminar a {dog.name}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </Sheet>
  );
}
