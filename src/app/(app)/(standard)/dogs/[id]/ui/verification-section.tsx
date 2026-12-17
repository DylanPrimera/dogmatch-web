"use client";

import { IconLock } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getDocuments } from "@/actions/verification/get-documents";
import { submitDocument } from "@/actions/verification/submit-document";
import { DocumentPicker } from "@/components/dogs/document-picker/document-picker";
import { VerifiedBadge } from "@/components/dogs/verified-badge/verified-badge";
import { Chip } from "@/components/ui/chip/chip";
import { Notice } from "@/components/ui/notice/notice";
import type { VerificationKind } from "@/interfaces/discovery";
import type { DogVerification } from "@/interfaces/dogs";
import type { DocumentSummary } from "@/interfaces/verification";
import { uploadToCloudinary } from "@/lib/cloudinary-upload";
import { queryKeys } from "@/lib/query-keys";
import { documentFileError, documentTypeLabel } from "@/utils/document-file";
import { errorMessage } from "@/utils/error-messages";
import { DocumentRow } from "./document-row";

interface VerificationSectionProps {
  dogId: string;
  initialDocuments: DocumentSummary[];
  verification: DogVerification;
  supportEmail: string;
}

function canSend(document: DocumentSummary): boolean {
  return document.status !== "PENDING" && !document.exhausted;
}

export function VerificationSection({ dogId, initialDocuments, verification, supportEmail }: VerificationSectionProps) {
  const queryClient = useQueryClient();
  const [chosenType, setChosenType] = useState<VerificationKind | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { data: documents } = useQuery({
    queryKey: queryKeys.documents(dogId),
    queryFn: async () => {
      const result = await getDocuments(dogId);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialDocuments,
  });
  const sendable = documents.filter(canSend).map((document) => document.type);
  const type = chosenType && sendable.includes(chosenType) ? chosenType : sendable[0];

  const mutation = useMutation({
    mutationFn: async ({ kind, selected }: { kind: VerificationKind; selected: File }) => {
      const uploaded = await uploadToCloudinary(selected, "VERIFICATION_DOCUMENT");
      if ("errorCode" in uploaded) return { ok: false as const, error: { code: uploaded.errorCode } };
      return submitDocument(dogId, kind, uploaded.publicId);
    },
    onSuccess: async (result) => {
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      setFile(null);
      queryClient.setQueryData(queryKeys.documents(dogId), result.data);
      await queryClient.invalidateQueries({ queryKey: queryKeys.dog(dogId) });
      await queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  function choose(selected: File) {
    const problem = documentFileError(selected);
    setError(problem);
    setFile(problem ? null : selected);
  }

  return (
    <section aria-labelledby="verification-title" className="card h-fit self-start p-5 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="verification-title" className="text-xl font-bold tracking-[-0.02em]">
          Verificación
        </h2>
        {verification.verified ? <VerifiedBadge kinds={verification.kinds} /> : null}
      </div>
      <p className="mt-2 text-sm leading-snug text-ink-2">
        Es opcional. Un administrador revisa que el nombre, la raza y la fecha coincidan con el perfil. Los perros verificados aparecen primero.
      </p>

      {documents.some((document) => document.status) ? (
        <ul aria-label="Documentos" className="mt-5 grid gap-3">
          {documents
            .filter((document) => document.status)
            .map((document) => (
              <DocumentRow key={document.type} document={document} supportEmail={supportEmail} />
            ))}
        </ul>
      ) : null}

      {type ? (
        <form
          className="mt-6 grid gap-4 border-t border-line pt-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (!file) return;
            setError(null);
            mutation.mutate({ kind: type, selected: file });
          }}
        >
          <h3 className="text-base font-bold">Subir un documento</h3>
          {error ? <Notice tone="error">{error}</Notice> : null}
          <fieldset>
            <legend className="sr-only">Tipo de documento</legend>
            <div className="flex flex-wrap gap-2">
              {sendable.map((kind) => (
                <Chip key={kind} name="documentType" value={kind} checked={type === kind} onChange={() => setChosenType(kind)}>
                  {documentTypeLabel(kind)}
                </Chip>
              ))}
            </div>
          </fieldset>
          <DocumentPicker id="document-file" file={file} disabled={mutation.isPending} onSelect={choose} onRemove={() => setFile(null)} />
          <button type="submit" className="btn btn-primary" disabled={!file || mutation.isPending}>
            Enviar a revisión
          </button>
          <p className="flex gap-2 text-[13px] leading-snug text-ink-2">
            <IconLock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Solo tú y los administradores pueden ver tus documentos.
          </p>
        </form>
      ) : null}
    </section>
  );
}
