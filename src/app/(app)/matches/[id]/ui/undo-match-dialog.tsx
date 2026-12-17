"use client";

import { Button } from "@/components/ui/button/button";
import { FieldError } from "@/components/ui/field/field";
import { Sheet } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";

interface UndoMatchDialogProps {
  open: boolean;
  myDogName: string;
  otherDogName: string;
  pending: boolean;
  errorCode: string | null;
  onConfirm: () => void;
  onClose: () => void;
}

export function UndoMatchDialog({ open, myDogName, otherDogName, pending, errorCode, onConfirm, onClose }: UndoMatchDialogProps) {
  return (
    <Sheet open={open} title={`¿Deshacer el match con ${otherDogName}?`} onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Se cierra el chat y se borran los mensajes. No bloqueas al dueño: {myDogName} y {otherDogName} pueden volver a aparecer y hacer match de
        nuevo.
      </p>
      {errorCode ? <FieldError id="undo-error">{errorMessage(errorCode)}</FieldError> : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <Button onClick={onConfirm} disabled={pending}>
          Deshacer match
        </Button>
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
      </div>
    </Sheet>
  );
}
