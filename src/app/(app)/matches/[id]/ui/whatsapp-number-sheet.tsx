"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button/button";
import { Sheet } from "@/components/ui/sheet/sheet";
import { WhatsappField } from "@/components/users/whatsapp-field/whatsapp-field";

interface WhatsappNumberSheetProps {
  open: boolean;
  pending: boolean;
  errorCode: string | null;
  onSubmit: (number: string) => void;
  onClose: () => void;
}

export function WhatsappNumberSheet({ open, pending, errorCode, onSubmit, onClose }: WhatsappNumberSheetProps) {
  const [number, setNumber] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(number);
  }

  return (
    <Sheet open={open} title="Agrega tu WhatsApp para compartirlo" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
          Todavía no tienes un número en tu perfil. Lo guardamos ahí y aceptas compartirlo en este match.
        </p>
        <div className="mt-5">
          <WhatsappField id="chat-wa" value={number} onChange={setNumber} errorCode={errorCode} optional={false} />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
          <Button type="submit" disabled={pending}>
            Guardar y compartir
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
        </div>
      </form>
    </Sheet>
  );
}
