import { FieldError, FieldHint } from "@/components/ui/field/field";
import { errorMessage } from "@/utils/error-messages";

interface WhatsappFieldProps {
  value: string;
  onChange: (value: string) => void;
  errorCode?: string | null;
  optional?: boolean;
  id?: string;
}

export function WhatsappField({ value, onChange, errorCode, optional = true, id = "wa" }: WhatsappFieldProps) {
  const messageId = `${id}-msg`;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        WhatsApp{optional ? <span className="font-normal text-ink-2"> (opcional)</span> : null}
      </label>
      <div className="flex gap-2">
        <span className="flex min-h-12 items-center rounded-xl border border-line-strong bg-ivory px-3.5 text-base font-semibold text-ink">
          +57
        </span>
        <input
          id={id}
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          className="field"
          placeholder="300 123 4567"
          value={value}
          required={!optional}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={errorCode ? true : undefined}
          aria-describedby={messageId}
        />
      </div>
      {errorCode ? (
        <FieldError id={messageId}>{errorMessage(errorCode)}</FieldError>
      ) : (
        <FieldHint id={messageId}>
          Solo se muestra a otro dueño si los dos aceptan compartirlo dentro de un match. Puedes quitarlo cuando quieras.
        </FieldHint>
      )}
    </div>
  );
}
