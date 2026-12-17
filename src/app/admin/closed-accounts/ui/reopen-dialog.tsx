"use client";

import { FieldError } from "@/components/ui/field/field";
import { Sheet } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";
import { ownerPhrase } from "@/utils/owner-label";

interface ReopenDialogProps {
  ownerLabel: string;
  pending: boolean;
  errorCode: string | null;
  onConfirm: () => void;
  onClose: () => void;
}

export function ReopenDialog({ ownerLabel, pending, errorCode, onConfirm, onClose }: ReopenDialogProps) {
  return (
    <Sheet open title={`¿Reabrir la cuenta del ${ownerPhrase(ownerLabel)}?`} onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Podrá entrar de nuevo y sus perros volverán a aparecer. Los mensajes y documentos que se borraron al cerrar no vuelven: tendrá que subir otra
        vez sus documentos de verificación.
      </p>
      {errorCode ? <FieldError id="reopen-error">{errorMessage(errorCode)}</FieldError> : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <button type="button" className="btn btn-primary" disabled={pending} onClick={onConfirm}>
          Reabrir cuenta
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </Sheet>
  );
}
