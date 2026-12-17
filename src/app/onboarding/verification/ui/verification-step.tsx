"use client";

import { IconArrowLeft, IconClock, IconLock } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createDog } from "@/actions/dogs/create-dog";
import { submitDocument } from "@/actions/verification/submit-document";
import { DocumentPicker } from "@/components/dogs/document-picker/document-picker";
import { Badge } from "@/components/ui/badge/badge";
import { ButtonLink } from "@/components/ui/button/button";
import { Chip } from "@/components/ui/chip/chip";
import { Notice } from "@/components/ui/notice/notice";
import type { DogFlow } from "@/config/dog-flows";
import type { CreateDogInput } from "@/interfaces/dogs";
import type { VerificationKind } from "@/interfaces/discovery";
import { uploadToCloudinary } from "@/lib/cloudinary-upload";
import { queryKeys } from "@/lib/query-keys";
import { useOnboardingDraft } from "@/store/onboarding-draft-context";
import { documentFileError } from "@/utils/document-file";
import { errorMessage } from "@/utils/error-messages";

const photoErrorCodes = new Set([
  "UPLOAD_NOT_FOUND",
  "UPLOAD_ALREADY_USED",
  "UPLOAD_NOT_OWNED",
  "FILE_TOO_LARGE",
  "FILE_TYPE_NOT_ALLOWED",
  "PHOTO_COUNT_OUT_OF_RANGE",
]);

function fileUploadError(code: string, fileName: string): string {
  if (code === "FILE_TYPE_NOT_ALLOWED" || code === "FILE_TOO_LARGE") {
    return `«${fileName}» no se puede usar. Sube una foto o un PDF de hasta 10 MB.`;
  }
  return errorMessage(code);
}

export function VerificationStep({ flow }: { flow: DogFlow }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { dog, photos, setPhotos } = useOnboardingDraft();
  const [error, setError] = useState<string | null>(null);
  const [documentType, setDocumentType] = useState<VerificationKind>("VACCINATION_CARD");
  const [file, setFile] = useState<File | null>(null);
  const [photoProblem, setPhotoProblem] = useState(false);
  const enoughPhotos = photos.length >= 2;

  useEffect(() => {
    if (!dog) router.replace(flow.formPath);
    else if (!enoughPhotos && !error) router.replace(flow.photosPath);
  }, [dog, enoughPhotos, error, flow.formPath, flow.photosPath, router]);

  const mutation = useMutation({
    mutationFn: async ({ input, document }: { input: CreateDogInput; document: { type: VerificationKind; file: File } | null }) => {
      let uploadId: string | null = null;
      if (document) {
        const uploaded = await uploadToCloudinary(document.file, "VERIFICATION_DOCUMENT");
        if ("errorCode" in uploaded) return { stage: "document" as const, code: uploaded.errorCode, fileName: document.file.name };
        uploadId = uploaded.publicId;
      }
      const created = await createDog(input);
      if (!created.ok) return { stage: "dog" as const, code: created.error.code };
      if (!document || !uploadId) return { stage: "done" as const, dogId: created.data.id, documentSent: true };
      const sent = await submitDocument(created.data.id, document.type, uploadId);
      return { stage: "done" as const, dogId: created.data.id, documentSent: sent.ok };
    },
    onSuccess: async (result) => {
      if (result.stage === "document") {
        setError(fileUploadError(result.code, result.fileName));
        return;
      }
      if (result.stage === "dog") {
        if (photoErrorCodes.has(result.code)) {
          setPhotos([]);
          setPhotoProblem(true);
          setError(`Hay un problema con las fotos de ${dog?.name ?? "tu perro"}, no con la verificación. ${errorMessage(result.code)} Vuelve al paso de fotos y súbelas de nuevo.`);
          return;
        }
        setError(errorMessage(result.code));
        return;
      }
      await queryClient.invalidateQueries({ queryKey: queryKeys.me });
      await queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
      router.push(result.documentSent ? flow.donePath : `/dogs/${result.dogId}`);
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  if (!dog || (!enoughPhotos && !error)) return null;

  function create(document: { type: VerificationKind; file: File } | null) {
    if (!dog) return;
    setError(null);
    setPhotoProblem(false);
    mutation.mutate({
      input: {
        name: dog.name,
        breedSlug: dog.breed.slug,
        sex: dog.sex,
        birthDate: dog.birthDate,
        ...(dog.bio ? { bio: dog.bio } : {}),
        photoUploadIds: photos.map((photo) => photo.publicId),
      },
      document,
    });
  }

  function choose(selected: File) {
    const problem = documentFileError(selected);
    setError(problem);
    setFile(problem ? null : selected);
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Verifica a {dog.name}</h1>
        <Badge tone="pending">Opcional</Badge>
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Un administrador revisa que el nombre, la raza y la fecha coincidan con el perfil. Los perros verificados aparecen
        primero. Puedes hacerlo más tarde desde el perfil del perro.
      </p>

      {error ? (
        <Notice tone="error" className="mt-5">
          {error}
        </Notice>
      ) : null}
      {photoProblem ? (
        <div className="mt-3">
          <ButtonLink href={flow.photosPath} variant="secondary">
            Volver al paso de fotos
          </ButtonLink>
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (file) create({ type: documentType, file });
        }}
        className="mt-6 grid gap-6"
      >
        <fieldset>
          <legend className="field-label">Tipo de documento</legend>
          <div className="flex flex-wrap gap-2">
            <Chip
              name="documentType"
              value="VACCINATION_CARD"
              checked={documentType === "VACCINATION_CARD"}
              onChange={() => setDocumentType("VACCINATION_CARD")}
            >
              Carné de vacunas
            </Chip>
            <Chip name="documentType" value="PEDIGREE" checked={documentType === "PEDIGREE"} onChange={() => setDocumentType("PEDIGREE")}>
              Pedigrí
            </Chip>
          </div>
        </fieldset>

        <DocumentPicker id="doc-file" file={file} large disabled={mutation.isPending} onSelect={choose} onRemove={() => setFile(null)} />

        <p className="flex items-start gap-2 text-[13px] leading-snug text-ink-2">
          <IconLock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>Solo tú y los administradores pueden ver tus documentos.</span>
        </p>
        <p className="flex items-start gap-2 text-[13px] leading-snug text-ink-2">
          <IconClock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Respondemos en unas 48 horas.
        </p>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Link href={flow.photosPath} className="btn btn-secondary">
            <IconArrowLeft className="size-5 shrink-0" aria-hidden="true" />
            Atrás
          </Link>
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              className="btn btn-text justify-center"
              onClick={() => create(null)}
              disabled={mutation.isPending || !enoughPhotos}
            >
              Ahora no
            </button>
            <button type="submit" className="btn btn-primary" disabled={!file || mutation.isPending || !enoughPhotos}>
              Enviar y crear perfil
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
