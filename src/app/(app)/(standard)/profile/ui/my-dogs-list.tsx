"use client";

import { IconCheck, IconClock, IconPencil, IconPlus, IconTrash } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getMyDogs } from "@/actions/dogs/get-my-dogs";
import { setActiveDog } from "@/actions/users/set-active-dog";
import { Badge } from "@/components/ui/badge/badge";
import { Notice } from "@/components/ui/notice/notice";
import type { Dog } from "@/interfaces/dogs";
import { queryKeys } from "@/lib/query-keys";
import { sexLabel } from "@/utils/dog-dates";
import { errorMessage } from "@/utils/error-messages";
import { DeleteDogDialog } from "./delete-dog-dialog";

export function MyDogsList({ dogs: initialDogs }: { dogs: Dog[] }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [deleting, setDeleting] = useState<Dog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { data: dogs } = useQuery({
    queryKey: queryKeys.myDogs,
    queryFn: async () => {
      const result = await getMyDogs();
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialDogs,
  });
  const onlyDog = dogs.length === 1 ? dogs[0] : null;

  const activate = useMutation({
    mutationFn: setActiveDog,
    onSuccess: async (result) => {
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      queryClient.setQueryData(queryKeys.me, result.data);
      await queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  return (
    <section aria-labelledby="dogs-title" className="card p-5 lg:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="dogs-title" className="text-xl font-bold tracking-[-0.02em]">
          Mis perros
        </h2>
        <Link href="/dogs/new" className="btn btn-secondary btn-sm">
          <IconPlus className="size-[18px] shrink-0" aria-hidden="true" />
          Agregar perro
        </Link>
      </div>
      <p className="mt-1 text-sm leading-snug text-ink-2">El perro activo es el que ves en Descubrir y Buscar.</p>
      {onlyDog ? (
        <Notice id="last-dog-note" className="mt-3">
          {onlyDog.name} es tu único perro. Tu cuenta debe tener al menos un perro, así que no se puede eliminar.
        </Notice>
      ) : null}
      {error ? (
        <Notice tone="error" className="mt-3">
          {error}
        </Notice>
      ) : null}
      <ul className="mt-4 grid gap-3">
        {dogs.map((dog) => (
          <li
            key={dog.id}
            className={dog.isActive ? "rounded-xl border border-accent bg-accent-soft p-3.5" : "rounded-xl border border-line bg-paper p-3.5"}
          >
            <div className="flex items-center gap-3">
              <span className="size-14 shrink-0 overflow-hidden rounded-full bg-line">
                {dog.photos[0] ? (
                  <Image src={dog.photos[0].url} alt="" width={112} height={112} unoptimized className="size-full object-cover" />
                ) : null}
              </span>
              <div className="min-w-0 flex-1">
                {dog.verification.inReview ? (
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-bold">
                    {dog.name}
                    <Badge tone="pending">
                      <IconClock className="size-4 shrink-0" aria-hidden="true" />
                      En revisión
                    </Badge>
                  </p>
                ) : (
                  <p className="text-base font-bold">{dog.name}</p>
                )}
                <p className="text-sm text-ink-2">
                  {dog.breed.name} · {sexLabel(dog.sex)} · {dog.ageLabel}
                </p>
              </div>
              <button
                type="button"
                className="ml-auto flex size-11 items-center justify-center rounded-full text-ink hover:bg-ivory"
                aria-label={`Eliminar a ${dog.name}`}
                aria-describedby={onlyDog ? "last-dog-note" : undefined}
                disabled={onlyDog !== null}
                onClick={() => setDeleting(dog)}
              >
                <IconTrash className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {dog.isActive ? (
                <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-accent px-3.5 text-sm font-semibold text-on-accent">
                  <IconCheck className="size-4 shrink-0" aria-hidden="true" />
                  Perro activo
                </span>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={activate.isPending}
                  onClick={() => {
                    setError(null);
                    activate.mutate(dog.id);
                  }}
                >
                  Hacer activo
                </button>
              )}
              <Link href={`/dogs/${dog.id}`} className="btn btn-secondary btn-sm">
                <IconPencil className="size-[18px] shrink-0" aria-hidden="true" />
                Editar
              </Link>
            </div>
          </li>
        ))}
      </ul>
      {deleting ? (
        <DeleteDogDialog
          dog={deleting}
          dogs={dogs}
          onClose={() => setDeleting(null)}
          onDeleted={() => {
            setDeleting(null);
            void queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
            void queryClient.invalidateQueries({ queryKey: queryKeys.me });
            router.refresh();
          }}
        />
      ) : null}
    </section>
  );
}
