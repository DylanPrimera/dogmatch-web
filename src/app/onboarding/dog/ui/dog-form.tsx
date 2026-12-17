"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Chip } from "@/components/ui/chip/chip";
import { FieldError } from "@/components/ui/field/field";
import { Notice } from "@/components/ui/notice/notice";
import type { Breed, Sex } from "@/interfaces/dogs";
import type { DogDraft } from "@/store/onboarding-draft-context";
import { isYoungerThanTwelveMonths, todayInBogota } from "@/utils/dog-dates";
import { BreedCombobox, breedSearchStatus } from "./breed-combobox";

interface DogFormProps {
  breeds: Breed[];
  initial: DogDraft | null;
  backHref: string;
  onSubmit: (draft: DogDraft) => void;
}

interface FormErrors {
  name: boolean;
  breed: boolean;
  sex: boolean;
  birthDate: boolean;
}

const noErrors: FormErrors = { name: false, breed: false, sex: false, birthDate: false };

export function DogForm({ breeds, initial, backHref, onSubmit }: DogFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [breed, setBreed] = useState<Breed | null>(initial?.breed ?? null);
  const [breedText, setBreedText] = useState(initial?.breed.name ?? "");
  const [sex, setSex] = useState<Sex | null>(initial?.sex ?? null);
  const [birthDate, setBirthDate] = useState(initial?.birthDate ?? "");
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [errors, setErrors] = useState<FormErrors>(noErrors);
  const today = todayInBogota();
  const status = breedSearchStatus(breeds, breedText, breed);
  const breedUnavailable = status === "blocked" || status === "notLaunched";
  const validBirthDate = birthDate !== "" && birthDate <= today;
  const young = validBirthDate && isYoungerThanTwelveMonths(birthDate, today);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: FormErrors = {
      name: name.trim() === "",
      breed: breed === null,
      sex: sex === null,
      birthDate: !validBirthDate,
    };
    setErrors(next);
    if (next.name || next.breed || next.sex || next.birthDate || !breed || !sex) return;
    onSubmit({ name: name.trim(), breed, sex, birthDate, bio: bio.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-6" noValidate>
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
          placeholder="Luna"
          maxLength={60}
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "dog-name-msg" : undefined}
        />
        {errors.name ? <FieldError id="dog-name-msg">Escribe el nombre de tu perro.</FieldError> : null}
      </div>

      <BreedCombobox
        breeds={breeds}
        text={breedText}
        value={breed}
        onTextChange={setBreedText}
        onChange={setBreed}
        missing={errors.breed}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <fieldset>
          <legend className="field-label">Sexo</legend>
          <div className="flex gap-2">
            <Chip
              name="sex"
              value="FEMALE"
              checked={sex === "FEMALE"}
              onChange={() => setSex("FEMALE")}
              aria-invalid={errors.sex && !sex ? true : undefined}
            >
              Hembra
            </Chip>
            <Chip
              name="sex"
              value="MALE"
              checked={sex === "MALE"}
              onChange={() => setSex("MALE")}
              aria-invalid={errors.sex && !sex ? true : undefined}
            >
              Macho
            </Chip>
          </div>
          {errors.sex && !sex ? <FieldError id="dog-sex-msg">Elige el sexo de tu perro.</FieldError> : null}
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
            max={today}
            value={birthDate}
            onChange={(event) => setBirthDate(event.target.value)}
            aria-invalid={errors.birthDate && !validBirthDate ? true : undefined}
            aria-describedby={errors.birthDate && !validBirthDate ? "dog-birth-msg" : undefined}
          />
          {errors.birthDate && !validBirthDate ? (
            <FieldError id="dog-birth-msg">Elige la fecha de nacimiento.</FieldError>
          ) : null}
          {young ? <Notice className="mt-2">Aparecerá en Descubrir y Buscar cuando cumpla 12 meses.</Notice> : null}
        </div>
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
          placeholder="Cuenta algo de tu perro"
          maxLength={1000}
          value={bio}
          onChange={(event) => setBio(event.target.value)}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link href={backHref} className="btn btn-secondary">
          <IconArrowLeft className="size-5 shrink-0" aria-hidden="true" />
          Atrás
        </Link>
        <button type="submit" className="btn btn-primary" disabled={breedUnavailable}>
          Continuar
          <IconArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
