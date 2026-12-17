"use client";

import { IconAlertCircle, IconArrowLeft, IconArrowRight, IconInfoCircle } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { DogFlow } from "@/config/dog-flows";
import { maxUploadBytes, uploadToCloudinary } from "@/lib/cloudinary-upload";
import { useOnboardingDraft, type DraftPhoto } from "@/store/onboarding-draft-context";
import { errorMessage } from "@/utils/error-messages";
import { isSupportedPhoto } from "@/utils/photo-format";
import { megabytesLabel } from "@/utils/file-size";
import { PhotoGrid } from "./photo-grid";

const maxPhotos = 6;
const minPhotos = 2;
const maxAddTiles = 3;

interface PendingPhoto {
  key: string;
  previewUrl: string;
  publicId: string | null;
}

interface Failure {
  key: string;
  message: string;
  sizeLabel: string;
}

function failureMessage(file: File, code: string): string {
  if (code === "FILE_TOO_LARGE") {
    return `La foto «${file.name}» pesa ${megabytesLabel(file.size)} y no se subió. El máximo es 10 MB por foto.`;
  }
  return `La foto «${file.name}» no se subió. ${errorMessage(code)}`;
}

export function PhotosStep({ flow }: { flow: DogFlow }) {
  const router = useRouter();
  const { dog, photos: draftPhotos, setPhotos } = useOnboardingDraft();
  const [photos, setLocalPhotos] = useState<PendingPhoto[]>(() =>
    draftPhotos.map((photo) => ({ key: photo.publicId, previewUrl: photo.previewUrl, publicId: photo.publicId })),
  );
  const [failures, setFailures] = useState<Failure[]>([]);
  const counter = useRef(0);

  useEffect(() => {
    if (!dog) router.replace(flow.formPath);
  }, [dog, flow.formPath, router]);

  useEffect(() => {
    const done: DraftPhoto[] = photos.flatMap((photo) =>
      photo.publicId ? [{ publicId: photo.publicId, previewUrl: photo.previewUrl }] : [],
    );
    setPhotos(done);
  }, [photos, setPhotos]);

  if (!dog) return null;

  const uploading = photos.some((photo) => photo.publicId === null);
  const count = photos.length;
  const canContinue = count >= minPhotos && !uploading;

  async function handleAdd(files: File[]) {
    const accepted = files.slice(0, Math.max(maxPhotos - photos.length, 0));
    const nextFailures: Failure[] = [];
    for (const file of accepted) {
      counter.current += 1;
      const key = `local-${counter.current}`;
      if (file.size > maxUploadBytes) {
        nextFailures.push({ key, message: failureMessage(file, "FILE_TOO_LARGE"), sizeLabel: megabytesLabel(file.size) });
        continue;
      }
      if (!(await isSupportedPhoto(file))) {
        nextFailures.push({ key, message: failureMessage(file, "FILE_TYPE_NOT_ALLOWED"), sizeLabel: megabytesLabel(file.size) });
        continue;
      }
      const previewUrl = URL.createObjectURL(file);
      setLocalPhotos((current) => [...current, { key, previewUrl, publicId: null }]);
      void uploadToCloudinary(file, "DOG_PHOTO").then((result) => {
        if ("publicId" in result) {
          setLocalPhotos((current) =>
            current.map((photo) => (photo.key === key ? { ...photo, publicId: result.publicId } : photo)),
          );
          return;
        }
        setLocalPhotos((current) => current.filter((photo) => photo.key !== key));
        setFailures((current) => [
          ...current,
          { key, message: failureMessage(file, result.errorCode), sizeLabel: megabytesLabel(file.size) },
        ]);
      });
    }
    setFailures(nextFailures);
  }

  function handleRemove(key: string) {
    setLocalPhotos((current) => current.filter((photo) => photo.key !== key));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canContinue) router.push(flow.verificationPath);
  }

  const showNotice = failures.length > 0 || count === 1;
  const addTiles = Math.min(maxAddTiles, maxPhotos - count);

  return (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Fotos de {dog.name}</h1>
        <p className="text-sm font-semibold text-ink-2">{count} de 6</p>
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Sube entre 2 y 6 fotos. Cada una puede pesar hasta 10 MB. La primera es la principal.
      </p>

      {showNotice ? (
        <p className="notice notice--error mt-5" role="alert">
          <IconAlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span>
            {failures.map((failure) => `${failure.message} `).join("")}
            {count < minPhotos ? "Necesitas al menos 2 fotos para continuar." : null}
          </span>
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6">
        <PhotoGrid
          photos={photos.map((photo, index) => ({
            key: photo.key,
            url: photo.previewUrl,
            alt: index === 0 ? `Foto principal de ${dog.name}` : `Foto ${index + 1} de ${dog.name}`,
          }))}
          failures={failures}
          addTiles={addTiles}
          removeButtonClassName="size-9"
          showPrincipal
          multipleFirst
          onAdd={handleAdd}
          onRemove={handleRemove}
        />
        <p className="flex items-start gap-2 text-[13px] leading-snug text-ink-2">
          <IconInfoCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Quitamos los datos de ubicación que traen las fotos del celular.
        </p>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Link href={flow.formPath} className="btn btn-secondary">
            <IconArrowLeft className="size-5 shrink-0" aria-hidden="true" />
            Atrás
          </Link>
          <button type="submit" className="btn btn-primary" disabled={!canContinue}>
            Continuar
            <IconArrowRight className="size-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </form>
    </>
  );
}
