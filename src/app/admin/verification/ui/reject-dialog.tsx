"use client";

import { useState } from "react";
import { FieldError } from "@/components/ui/field/field";
import { Sheet, SheetTitle } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";

interface RejectDialogProps {
  dogName: string;
  pending: boolean;
  errorCode: string | null;
  onConfirm: (reason: string) => void;
  onClose: () => void;
}

export function RejectDialog({ dogName, pending, errorCode, onConfirm, onClose }: RejectDialogProps) {
  const [reason, setReason] = useState("");
  const [missing, setMissing] = useState(false);
  return (
    <Sheet open onClose={onClose}>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!reason.trim()) {
            setMissing(true);
            return;
          }
          onConfirm(reason.trim());
        }}
      >
        <SheetTitle className="text-xl font-bold tracking-[-0.02em]">
          Rechazar el documento de {dogName}
        </SheetTitle>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">El dueño verá este motivo y podrá subir otro documento.</p>
        <label htmlFor="reject-reason" className="field-label mt-5">
          Motivo
        </label>
        <textarea
          id="reject-reason"
          rows={4}
          maxLength={500}
          className="field"
          placeholder="Por ejemplo: el nombre del carné no coincide con el del perfil."
          aria-invalid={missing || undefined}
          aria-describedby={missing ? "reject-msg" : undefined}
          value={reason}
          onChange={(event) => {
            setReason(event.target.value);
            setMissing(false);
          }}
        />
        {missing ? <FieldError id="reject-msg">Escribe el motivo para poder rechazar.</FieldError> : null}
        {errorCode ? <FieldError id="reject-error">{errorMessage(errorCode)}</FieldError> : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
          <button type="submit" className="btn btn-primary" disabled={pending}>
            Rechazar
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </form>
    </Sheet>
  );
}
