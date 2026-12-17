"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { deleteAccount } from "@/actions/users/delete-account";
import { Notice } from "@/components/ui/notice/notice";
import { Sheet } from "@/components/ui/sheet/sheet";
import { errorMessage } from "@/utils/error-messages";

export function DeleteAccountSheet({ onClose, onDeleted }: { onClose: () => void; onDeleted: () => void }) {
  const [understood, setUnderstood] = useState(false);
  const mutation = useMutation({
    mutationFn: deleteAccount,
    onSuccess: (result) => {
      if (result.ok) onDeleted();
    },
  });
  const errorCode = mutation.isError ? "INTERNAL_ERROR" : mutation.data && !mutation.data.ok ? mutation.data.error.code : null;

  return (
    <Sheet open title="¿Eliminar tu cuenta?" onClose={onClose}>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Se eliminan de inmediato tu perfil, tus perros, sus fotos, tus documentos, tus likes y tus mensajes.
      </p>
      <Notice className="mt-3">
        Si hay un reporte abierto sobre ti, los mensajes y documentos de esa conversación se conservan hasta resolverlo y luego se borran.
      </Notice>
      {errorCode ? (
        <Notice tone="error" className="mt-3">
          {errorMessage(errorCode)}
        </Notice>
      ) : null}
      <label className="consent mt-4">
        <input type="checkbox" checked={understood} onChange={(event) => setUnderstood(event.target.checked)} />
        <span className="font-semibold">Entiendo que no se puede deshacer</span>
      </label>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
        <button type="button" className="btn btn-primary" disabled={!understood || mutation.isPending} onClick={() => mutation.mutate()}>
          Eliminar mi cuenta
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </Sheet>
  );
}
