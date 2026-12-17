"use client";

import { IconCake, IconGenderFemale, IconGenderMale, IconMapPin, IconPaw, IconPawOff } from "@tabler/icons-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { VerifiedBadge } from "@/components/dogs/verified-badge/verified-badge";
import type { PublicDog } from "@/interfaces/discovery";
import { sexLabel } from "@/utils/dog-dates";
import { distanceLabel } from "@/utils/dog-labels";
import type { SwipeDirection } from "./swipe-gesture";

interface DogCardProps {
  dog: PublicDog;
  stamp: SwipeDirection | null;
  children: ReactNode;
}

export function DogCard({ dog, stamp, children }: DogCardProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const total = dog.photos.length;
  const SexIcon = dog.sex === "FEMALE" ? IconGenderFemale : IconGenderMale;
  const place = dog.distanceBand ? distanceLabel(dog.distanceBand, true) : dog.municipalityName;
  return (
    <article className="card overflow-hidden lg:grid lg:grid-cols-2" aria-labelledby="deck-name">
      <div className="relative aspect-[3/2] overflow-hidden bg-line lg:aspect-auto lg:min-h-[34rem]">
        {dog.photos.map((photo, index) => (
          <Image
            key={photo.id}
            src={photo.url}
            alt={`${dog.name}, foto ${index + 1} de ${total}`}
            width={1200}
            height={800}
            unoptimized
            hidden={index !== photoIndex}
            draggable={false}
            className="absolute inset-0 size-full object-cover"
          />
        ))}
        <fieldset className="absolute inset-x-3 top-2.5 z-10 flex gap-1.5" aria-label={`Fotos de ${dog.name}`}>
          {dog.photos.map((photo, index) => (
            <span key={photo.id} className={index === photoIndex ? "photo-seg is-current" : "photo-seg"} />
          ))}
        </fieldset>
        <button
          type="button"
          className="absolute inset-y-0 left-0 z-[5] w-1/2 cursor-pointer"
          aria-label="Foto anterior"
          onClick={() => setPhotoIndex((index) => Math.max(0, index - 1))}
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 z-[5] w-1/2 cursor-pointer"
          aria-label="Foto siguiente"
          onClick={() => setPhotoIndex((index) => Math.min(total - 1, index + 1))}
        />
        {dog.verification ? (
          <VerifiedBadge kinds={dog.verification.kinds} className="absolute bottom-3 left-3 shadow-[0_6px_16px_-8px_rgba(43,26,31,.5)]" />
        ) : null}
        {stamp === "like" ? (
          <span className="swipe-stamp swipe-stamp--like top-14">
            <IconPaw className="size-6 shrink-0" aria-hidden="true" />
            Me gusta
          </span>
        ) : null}
        {stamp === "pass" ? (
          <span className="swipe-stamp swipe-stamp--pass top-14">
            <IconPawOff className="size-6 shrink-0" aria-hidden="true" />
            Pasar
          </span>
        ) : null}
      </div>
      <div className="flex flex-col p-4 lg:p-10">
        <div>
          <h2 id="deck-name" className="text-[1.875rem] font-bold leading-none tracking-[-0.03em] lg:text-[3.25rem]">
            {dog.name}
          </h2>
          <p className="mt-1.5 text-base text-ink-2 lg:mt-3 lg:text-lg">{dog.breed.name}</p>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px] lg:mt-7 lg:grid lg:gap-4 lg:text-base">
          <li className="flex items-center gap-2">
            <SexIcon className="size-[18px] shrink-0 text-ink-2" aria-hidden="true" />
            {sexLabel(dog.sex)}
          </li>
          <li className="flex items-center gap-2">
            <IconCake className="size-[18px] shrink-0 text-ink-2" aria-hidden="true" />
            {dog.ageLabel}
          </li>
          {place ? (
            <li className="flex items-center gap-2">
              <IconMapPin className="size-[18px] shrink-0 text-ink-2" aria-hidden="true" />
              {place}
            </li>
          ) : null}
        </ul>
        {dog.bio ? <p className="mt-3 text-[15px] leading-relaxed text-ink lg:mt-6 lg:text-base">{dog.bio}</p> : null}
        {children}
      </div>
    </article>
  );
}
