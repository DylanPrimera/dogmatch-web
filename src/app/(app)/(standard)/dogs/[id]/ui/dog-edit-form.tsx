"use client";

import { IconCake, IconLock, IconMapPin } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { updateDog } from "@/actions/dogs/update-dog";
import { Chip } from "@/components/ui/chip/chip";
import { FieldError } from "@/components/ui/field/field";
import { Notice } from "@/components/ui/notice/notice";
import type { Breed, Dog, Sex, UpdateDogInput } from "@/interfaces/dogs";
import type { Municipality } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";
import { ageSentence, longDate, sexLabel, todayInBogota } from "@/utils/dog-dates";
import { errorMessage } from "@/utils/error-messages";
import { LockedFieldsNotice } from "./locked-fields-notice";

interface DogEditFormProps {
  dog: Dog;
  breeds: Breed[];
  municipality: Municipality | null;
}

function AgeLine({ ageLabel }: { ageLabel: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink-2">
      <IconCake className="size-4 shrink-0" aria-hidden="true" />
      {ageSentence(ageLabel)}
    </p>
  );
}

function LockedValue({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="field-label">{label}</p>
      <p className="locked-field">
        {value}
        <IconLock className="size-4 shrink-0 text-ink-2" aria-hidden="true" />
      </p>
    </div>
  );
}

export function DogEditForm({ dog, breeds, municipality }: DogEditFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [name, setName] = useState(dog.name);
  const [breedSlug, setBreedSlug] = useState(dog.breed.slug);
  const [sex, setSex] = useState<Sex>(dog.sex);
  const [birthDate, setBirthDate] = useState(dog.birthDate);
  const [bio, setBio] = useState(dog.bio ?? "");
  const [nameMissing, setNameMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const locked = dog.lockedFields.length > 0;
  const launchBreeds = breeds.filter((breed) => breed.availability === "LAUNCH");

  const mutation = useMutation({
    mutationFn: (input: UpdateDogInput) => updateDog(dog.id, input),
    onSuccess: (result) => {
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      queryClient.setQueryData(queryKeys.dog(dog.id), result.data);
      void queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
      setSaved(true);
      router.refresh();
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaved(false);
    const trimmedName = name.trim();
    setNameMissing(trimmedName === "");
    if (trimmedName === "") return;
    const input: UpdateDogInput = {};
    if (trimmedName !== dog.name) input.name = trimmedName;
    if (bio.trim() !== (dog.bio ?? "")) input.bio = bio.trim() === "" ? null : bio.trim();
    if (!locked) {
      if (breedSlug !== dog.breed.slug) input.breedSlug = breedSlug;
      if (sex !== dog.sex) input.sex = sex;
      if (birthDate !== dog.birthDate && birthDate !== "") input.birthDate = birthDate;
    }
    mutation.mutate(input);
  }

  return (
    <section aria-labelledby="data-title" className="card p-5 lg:p-6">
      <h2 id="data-title" className="text-xl font-bold tracking-[-0.02em]">
        Datos de {dog.name}
      </h2>
      {saved ? (
        <Notice tone="success" className="mt-4">
          Guardamos tus cambios.
        </Notice>
      ) : null}
      {error ? (
        <Notice tone="error" className="mt-4">
          {error}
        </Notice>
      ) : null}
      <form className="mt-5 grid gap-5" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="dog-name" className="field-label">
              Nombre
            </label>
            <input
              id="dog-name"
              name="name"
              type="text"
              className="field"
              autoComplete="off"
              maxLength={60}
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={nameMissing ? true : undefined}
              aria-describedby={nameMissing ? "dog-name-msg" : undefined}
            />
            {nameMissing ? <FieldError id="dog-name-msg">Escribe el nombre de tu perro.</FieldError> : null}
          </div>
          {locked ? (
            <>
              <LockedFieldsNotice dogName={dog.name} />
              <LockedValue label="Raza" value={dog.breed.name} />
              <LockedValue label="Sexo" value={sexLabel(dog.sex)} />
              <div>
                <LockedValue label="Fecha de nacimiento" value={longDate(dog.birthDate)} />
                <AgeLine ageLabel={dog.ageLabel} />
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="dog-breed" className="field-label">
                  Raza
                </label>
                <select
                  id="dog-breed"
                  name="breed"
                  className="field"
                  value={breedSlug}
                  onChange={(event) => setBreedSlug(event.target.value)}
                >
                  {launchBreeds.map((breed) => (
                    <option key={breed.slug} value={breed.slug}>
                      {breed.name}
                    </option>
                  ))}
                </select>
              </div>
              <fieldset>
                <legend className="field-label">Sexo</legend>
                <div className="flex gap-2">
                  <Chip name="sex" value="FEMALE" checked={sex === "FEMALE"} onChange={() => setSex("FEMALE")}>
                    Hembra
                  </Chip>
                  <Chip name="sex" value="MALE" checked={sex === "MALE"} onChange={() => setSex("MALE")}>
                    Macho
                  </Chip>
                </div>
              </fieldset>
              <div>
                <label htmlFor="dog-birth" className="field-label">
                  Fecha de nacimiento
                </label>
                <input
                  id="dog-birth"
                  name="birthDate"
                  type="date"
                  className="field"
                  max={todayInBogota()}
                  value={birthDate}
                  onChange={(event) => setBirthDate(event.target.value)}
                />
                <AgeLine ageLabel={dog.ageLabel} />
              </div>
            </>
          )}
        </div>
        <div>
          <p className="field-label">Ciudad</p>
          <p className="flex items-center gap-2 text-base text-ink">
            <IconMapPin className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
            {municipality ? `${municipality.name}, ${municipality.departmentName}` : null}
          </p>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">
            La ciudad es la tuya y la comparten todos tus perros.{" "}
            <Link href="/profile" className="font-semibold text-ink">
              Cambiarla en mi perfil
            </Link>
          </p>
        </div>
        <div>
          <label htmlFor="dog-bio" className="field-label">
            Descripción <span className="font-normal text-ink-2">(opcional)</span>
          </label>
          <textarea
            id="dog-bio"
            name="bio"
            rows={3}
            className="field"
            placeholder={`Cuenta algo de ${dog.name}`}
            maxLength={1000}
            value={bio}
            onChange={(event) => setBio(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" className="btn btn-primary" disabled={mutation.isPending}>
            Guardar cambios
          </button>
        </div>
      </form>
    </section>
  );
}
