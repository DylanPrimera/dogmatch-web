"use client";

import { useState } from "react";
import { FieldError } from "@/components/ui/field/field";
import { Sheet } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";

interface DismissDialogProps {
  pending: boolean;
  errorCode: string | null;
  onConfirm: (note: string) => void;
  onClose: () => void;
}

export function DismissDialog({ pending, errorCode, onConfirm, onClose }: DismissDialogProps) {
  const [note, setNote] = useState("");
  return (
    <Sheet open title="¿Descartar este reporte?" onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        No se toma ninguna medida. El reporte queda resuelto y se borran los mensajes que se conservaban por él.
      </p>
      <label htmlFor="dismiss-note" className="field-label mt-5">
        Nota <span className="font-normal text-ink-2">(opcional)</span>
      </label>
      <textarea id="dismiss-note" rows={2} maxLength={1000} className="field" value={note} onChange={(event) => setNote(event.target.value)} />
      {errorCode ? <FieldError id="dismiss-error">{errorMessage(errorCode)}</FieldError> : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <button type="button" className="btn btn-primary" disabled={pending} onClick={() => onConfirm(note.trim())}>
          Descartar reporte
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </Sheet>
  );
}
