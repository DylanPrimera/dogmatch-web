"use client";

import { Button } from "@/components/ui/button/button";
import { FieldError } from "@/components/ui/field/field";
import { Sheet } from "@/components/ui/sheet/sheet";
import type { BlockedOwner } from "@/interfaces/moderation";
import { errorMessage } from "@/utils/error-messages";
import { ownerPhrase } from "@/utils/owner-label";

interface UnblockDialogProps {
  owner: BlockedOwner;
  pending: boolean;
  errorCode: string | null;
  onConfirm: () => void;
  onClose: () => void;
}

export function UnblockDialog({ owner, pending, errorCode, onConfirm, onClose }: UnblockDialogProps) {
  return (
    <Sheet open title={`¿Desbloquear al ${ownerPhrase(owner.label)}?`} onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Podrán volver a verse en Descubrir y Buscar y hacer match otra vez. Se borran los likes anteriores entre sus perros, igual que al deshacer
        un match, para que puedan volver a aparecerse. Los matches y los mensajes anteriores no se recuperan.
      </p>
      {errorCode ? <FieldError id="unblock-error">{errorMessage(errorCode)}</FieldError> : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <Button onClick={onConfirm} disabled={pending}>
          Desbloquear
        </Button>
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
      </div>
    </Sheet>
  );
}
