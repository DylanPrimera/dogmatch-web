"use client";

import { Button } from "@/components/ui/button/button";
import { FieldError } from "@/components/ui/field/field";
import { Sheet } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";

interface BlockDialogProps {
  open: boolean;
  otherDogName: string;
  pending: boolean;
  errorCode: string | null;
  onConfirm: () => void;
  onClose: () => void;
}

export function BlockDialog({ open, otherDogName, pending, errorCode, onConfirm, onClose }: BlockDialogProps) {
  return (
    <Sheet open={open} title={`¿Bloquear al dueño de ${otherDogName}?`} onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Se deshacen los matches entre ustedes y se borran los mensajes. Mientras estén bloqueados no se verán en Descubrir, Buscar ni el chat. Si
        lo desbloqueas desde tu perfil, podrán volver a encontrarse y hacer match.
      </p>
      {errorCode ? <FieldError id="block-error">{errorMessage(errorCode)}</FieldError> : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <Button onClick={onConfirm} disabled={pending}>
          Bloquear
        </Button>
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
      </div>
    </Sheet>
  );
}
