"use client";

import { useState } from "react";
import { FieldError } from "@/components/ui/field/field";
import { Sheet, SheetTitle } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";
import { ownerPhrase } from "@/utils/owner-label";

interface CloseAccountDialogProps {
  ownerLabel: string;
  pending: boolean;
  errorCode: string | null;
  onConfirm: (reason: string) => void;
  onClose: () => void;
}

export function CloseAccountDialog({ ownerLabel, pending, errorCode, onConfirm, onClose }: CloseAccountDialogProps) {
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
          ¿Cerrar la cuenta del {ownerPhrase(ownerLabel)}?
        </SheetTitle>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
          No podrá entrar y sus perros desaparecen de Descubrir y Buscar. Se borran sus mensajes y documentos; los de este reporte se borran al
          resolverlo. Puede apelar por correo.
        </p>
        <label htmlFor="close-reason" className="field-label mt-5">
          Motivo del cierre
        </label>
        <textarea
          id="close-reason"
          rows={3}
          maxLength={1000}
          className="field"
          placeholder="Queda registrado con tu usuario."
          aria-invalid={missing || undefined}
          aria-describedby={missing ? "close-msg" : undefined}
          value={reason}
          onChange={(event) => {
            setReason(event.target.value);
            setMissing(false);
          }}
        />
        {missing ? <FieldError id="close-msg">Escribe el motivo del cierre.</FieldError> : null}
        {errorCode ? <FieldError id="close-error">{errorMessage(errorCode)}</FieldError> : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
          <button type="submit" className="btn btn-primary" disabled={pending}>
            Cerrar la cuenta
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </form>
    </Sheet>
  );
}
