"use client";

import { IconSend } from "@tabler/icons-react";
import { useState, type FormEvent } from "react";
import { FieldError } from "@/components/ui/field/field";
import type { MessageAck } from "@/interfaces/chat";
import { errorMessage } from "@/utils/error-messages";

export const maxMessageLength = 1000;

interface ComposerProps {
  onSend: (body: string) => Promise<MessageAck>;
}

export function Composer({ onSend }: ComposerProps) {
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const tooLong = body.length > maxMessageLength;
  const canSend = body.trim() !== "" && !tooLong && !sending;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSend) return;
    setSending(true);
    setErrorCode(null);
    const ack = await onSend(body);
    setSending(false);
    if (ack.ok) setBody("");
    else setErrorCode(ack.code);
  }

  return (
    <form
      className="border-t border-line bg-paper px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 lg:rounded-b-2xl lg:border lg:bg-card"
      onSubmit={handleSubmit}
    >
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <label htmlFor="message" className="sr-only">
            Mensaje
          </label>
          <textarea
            id="message"
            name="body"
            rows={1}
            maxLength={maxMessageLength}
            className="field min-h-12 resize-none py-3"
            placeholder="Escribe un mensaje"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            aria-invalid={errorCode || tooLong ? true : undefined}
            aria-describedby={errorCode ? "message-error message-count" : "message-count"}
          />
        </div>
        <button type="submit" className="btn btn-primary size-12 shrink-0 px-0" aria-label="Enviar mensaje" disabled={!canSend}>
          <IconSend className="size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
      <div aria-live="polite">{errorCode ? <FieldError id="message-error">{errorMessage(errorCode)}</FieldError> : null}</div>
      <p className="mt-1.5 text-right text-xs text-ink-2">
        <span id="message-count">
          {body.length}/{maxMessageLength}
        </span>
      </p>
    </form>
  );
}
