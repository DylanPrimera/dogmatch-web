"use client";

import { IconCheck, IconMail } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { reviewDocument } from "@/actions/admin/review-document";
import { FieldError } from "@/components/ui/field/field";
import type { ReviewInput, VerificationQueueItem } from "@/interfaces/verification";
import { documentTypeLabel } from "@/utils/document-file";
import { errorMessage } from "@/utils/error-messages";
import { dateOnlyShort } from "@/utils/moderation-dates";
import { RejectDialog } from "./reject-dialog";

interface ReviewPanelProps {
  document: VerificationQueueItem;
  onReviewed: (notice: string) => void;
}

function lowerFirst(value: string): string {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

export function ReviewPanel({ document, onReviewed }: ReviewPanelProps) {
  const [checked, setChecked] = useState<string[]>([]);
  const [validUntil, setValidUntil] = useState("");
  const [rejecting, setRejecting] = useState(false);
  const needsExpiry = document.type === "VACCINATION_CARD";
  const declared = [
    { key: "name", label: "Nombre", value: document.dog.name },
    { key: "breed", label: "Raza", value: document.dog.breedName },
    { key: "birthDate", label: "Fecha de nacimiento", value: dateOnlyShort(document.dog.birthDate) },
  ];
  const typeName = lowerFirst(documentTypeLabel(document.type));

  const mutation = useMutation({
    mutationFn: (input: ReviewInput) => reviewDocument(document.id, input),
    onSuccess: (result, input) => {
      if (!result.ok) return;
      setRejecting(false);
      onReviewed(
        input.decision === "APPROVE"
          ? `Aprobaste el ${typeName} de ${document.dog.name}. Verá la insignia al instante.`
          : `Rechazaste el ${typeName} de ${document.dog.name}. El dueño verá el motivo.`,
      );
    },
  });
  const errorCode = mutation.isError ? "INTERNAL_ERROR" : mutation.data && !mutation.data.ok ? mutation.data.error.code : null;
  const canApprove = checked.length === declared.length && (!needsExpiry || validUntil !== "") && !mutation.isPending;

  return (
    <div className="card p-5">
      <h3 className="text-lg font-bold tracking-[-0.02em]">{document.dog.name} · lo que declaró el dueño</h3>
      <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-2">
        <IconMail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>
          {document.ownerLabel}
          <br />
          <span className="break-all">{document.ownerEmail}</span>
        </span>
      </p>
      <p className="mt-3 text-sm text-ink-2">Marca lo que coincide con el documento.</p>
      <ul className="mt-4 grid gap-2">
        {declared.map((item) => (
          <li key={item.key}>
            <label className="consent" aria-label={`${item.label}: ${item.value}`}>
              <input
                type="checkbox"
                checked={checked.includes(item.key)}
                onChange={(event) =>
                  setChecked((current) => (event.target.checked ? [...current, item.key] : current.filter((key) => key !== item.key)))
                }
              />
              <span>
                <span className="block text-[13px] text-ink-2">{item.label}</span>
                <span className="font-semibold">{item.value}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      {needsExpiry ? (
        <div className="mt-4">
          <label htmlFor="valid-until" className="field-label">
            Vigente hasta
          </label>
          <input id="valid-until" type="date" className="field" value={validUntil} onChange={(event) => setValidUntil(event.target.value)} />
          <p className="field-hint">Fecha de la próxima vacuna del carné. La verificación vence ese día.</p>
        </div>
      ) : null}
      {errorCode && !rejecting ? <FieldError id="review-error">{errorMessage(errorCode)}</FieldError> : null}
      <div className="mt-5 grid gap-3">
        <button
          type="button"
          className="btn btn-primary"
          disabled={!canApprove}
          onClick={() => mutation.mutate(needsExpiry ? { decision: "APPROVE", validUntil } : { decision: "APPROVE" })}
        >
          <IconCheck className="size-5 shrink-0" aria-hidden="true" />
          Aprobar
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            mutation.reset();
            setRejecting(true);
          }}
        >
          Rechazar con motivo
        </button>
      </div>
      {rejecting ? (
        <RejectDialog
          dogName={document.dog.name}
          pending={mutation.isPending}
          errorCode={errorCode}
          onConfirm={(reason) => mutation.mutate({ decision: "REJECT", reason })}
          onClose={() => setRejecting(false)}
        />
      ) : null}
    </div>
  );
}
