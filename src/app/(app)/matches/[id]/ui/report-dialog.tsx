"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { reportOwner } from "@/actions/moderation/report-owner";
import { FieldError } from "@/components/ui/field/field";
import { Sheet, SheetTitle } from "@/components/ui/sheet/sheet";
import type { ReportReason } from "@/interfaces/moderation";
import { errorMessage } from "@/utils/error-messages";
import { reportReasons } from "@/utils/report-reasons";

interface ReportDialogProps {
  open: boolean;
  matchId: string;
  otherDogName: string;
  onClose: () => void;
  onReported: () => void;
}

export function ReportDialog({ open, matchId, otherDogName, onClose, onReported }: ReportDialogProps) {
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [details, setDetails] = useState("");
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: reportOwner,
    onSuccess: (result) => {
      if (!result.ok) {
        setErrorCode(result.error.code);
        return;
      }
      setReason(null);
      setDetails("");
      onReported();
    },
    onError: () => setErrorCode("INTERNAL_ERROR"),
  });

  function submit() {
    if (!reason) return;
    if (reason === "OTHER" && !details.trim()) {
      setErrorCode("REPORT_DETAILS_REQUIRED");
      return;
    }
    setErrorCode(null);
    mutation.mutate({ matchId, reason, ...(reason === "OTHER" ? { details: details.trim() } : {}) });
  }

  const detailsMissing = errorCode === "REPORT_DETAILS_REQUIRED";

  return (
    <Sheet open={open} onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <SheetTitle className="text-xl font-bold tracking-[-0.02em]">
          Reportar al dueño de {otherDogName}
        </SheetTitle>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">Elige el motivo. Un administrador revisa el reporte.</p>
        <fieldset className="mt-5">
          <legend className="sr-only">Motivo del reporte</legend>
          <div className="grid gap-2">
            {reportReasons.map((item) => (
              <label
                key={item.value}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line bg-paper px-4 py-2 text-[15px] font-medium has-[:checked]:border-accent has-[:checked]:bg-accent-soft"
              >
                <input
                  type="radio"
                  name="reason"
                  value={item.value}
                  className="size-5"
                  checked={reason === item.value}
                  onChange={() => {
                    setReason(item.value);
                    setErrorCode(null);
                  }}
                />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
        {reason === "OTHER" ? (
          <div className="mt-4">
            <label htmlFor="report-details" className="field-label">
              Cuéntanos qué pasó
            </label>
            <textarea
              id="report-details"
              name="details"
              rows={3}
              maxLength={1000}
              className="field"
              placeholder="Escribe aquí el motivo"
              aria-invalid={detailsMissing || undefined}
              aria-describedby={detailsMissing ? "report-details-error" : undefined}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
            {detailsMissing ? <FieldError id="report-details-error">{errorMessage("REPORT_DETAILS_REQUIRED")}</FieldError> : null}
          </div>
        ) : null}
        {errorCode && !detailsMissing ? <FieldError id="report-error">{errorMessage(errorCode)}</FieldError> : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:[&>*:first-child]:order-2">
          <button type="submit" className="btn btn-primary" disabled={!reason || mutation.isPending}>
            Enviar reporte
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </form>
    </Sheet>
  );
}
