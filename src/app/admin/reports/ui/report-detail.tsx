"use client";

import { IconLock, IconUserOff } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { resolveReport } from "@/actions/admin/resolve-report";
import type { ReportDetail as Detail, ResolveReportInput } from "@/interfaces/moderation";
import { adminClock, adminDateTime, dayMonthYear } from "@/utils/moderation-dates";
import { ownerPhrase } from "@/utils/owner-label";
import { reportReasonLabel } from "@/utils/report-reasons";
import { CloseAccountDialog } from "./close-account-dialog";
import { DismissDialog } from "./dismiss-dialog";

function resolutionText(report: Detail): string {
  const resolution = report.resolution;
  if (!resolution) return "";
  const by = resolution.resolvedByEmail ?? "un administrador";
  const date = dayMonthYear(resolution.resolvedAt);
  if (resolution.action === "CLOSE_ACCOUNT") return `Cuenta cerrada el ${date} por ${by}. Motivo: ${resolution.note ?? ""}`;
  return resolution.note ? `Reporte descartado el ${date} por ${by}. Nota: ${resolution.note}` : `Reporte descartado el ${date} por ${by}.`;
}

interface ReportDetailProps {
  report: Detail;
  onResolved: (notice: string) => void;
}

export function ReportDetail({ report, onResolved }: ReportDetailProps) {
  const [dialog, setDialog] = useState<"close" | "dismiss" | null>(null);
  const mutation = useMutation({
    mutationFn: (input: ResolveReportInput) => resolveReport(report.id, input),
    onSuccess: (result, input) => {
      if (!result.ok) return;
      setDialog(null);
      onResolved(
        input.action === "CLOSE_ACCOUNT"
          ? `Cerraste la cuenta del ${ownerPhrase(report.reported.label)} y resolviste el reporte.`
          : "Descartaste el reporte. Queda como resuelto.",
      );
    },
  });
  const errorCode = mutation.isError ? "INTERNAL_ERROR" : mutation.data && !mutation.data.ok ? mutation.data.error.code : null;
  const isOpen = report.status === "OPEN";

  return (
    <section aria-labelledby="rd-title" className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem] xl:items-start">
      <div className="card p-5 lg:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="rd-title" className="text-xl font-bold tracking-[-0.02em]">
            {reportReasonLabel(report.reason)}
          </h2>
          {isOpen ? null : <span className="badge badge-verified">Resuelto</span>}
        </div>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2">
          <div>
            <dt className="text-[13px] text-ink-2">Dueño reportado</dt>
            <dd className="font-semibold">{report.reported.label}</dd>
          </div>
          {report.reported.dogName ? (
            <div>
              <dt className="text-[13px] text-ink-2">Perro reportado</dt>
              <dd className="font-semibold">
                {report.reported.dogName}
                {report.reported.breedName ? ` · ${report.reported.breedName}` : ""}
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="text-[13px] text-ink-2">Correo del dueño reportado</dt>
            <dd className="break-all font-semibold">{report.reported.email}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-2">Reportó</dt>
            <dd className="font-semibold">{report.reporter.label}</dd>
            <dd className="break-all text-sm text-ink-2">{report.reporter.email}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-2">Fecha</dt>
            <dd className="font-semibold">{adminDateTime(report.createdAt)}</dd>
          </div>
        </dl>

        {report.resolution ? (
          <div className="mt-5 rounded-xl border border-line bg-paper p-4">
            <h3 className="text-sm font-bold">Resolución</h3>
            <p className="mt-1 text-[15px] leading-relaxed">{resolutionText(report)}</p>
            <p className="mt-2 text-[13px] text-ink-2">Los mensajes que se conservaban por este reporte ya se borraron.</p>
          </div>
        ) : null}

        {report.details ? (
          <div className="mt-5">
            <h3 className="text-sm font-bold">Texto del reporte</h3>
            <blockquote className="mt-2 rounded-xl border border-line bg-paper p-4 text-[15px] leading-relaxed">{report.details}</blockquote>
          </div>
        ) : null}

        {isOpen && report.messages.length > 0 ? (
          <div className="mt-5">
            <h3 className="text-sm font-bold">Contexto de la conversación</h3>
            <ul className="mt-2 grid gap-2 rounded-xl border border-line bg-paper p-3 text-[15px]">
              {report.messages.map((message) => (
                <li
                  key={message.id}
                  className={[
                    "max-w-[85%] rounded-xl px-3 py-2",
                    message.fromReported ? "ml-auto bg-accent-soft" : "bg-ivory",
                    message.reported ? "ring-2 ring-accent" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className={message.reported ? "block text-[12px] font-semibold text-accent-hover" : "block text-[12px] text-ink-2"}>
                    {message.reported ? "Mensaje reportado · " : ""}
                    {message.senderLabel} · {adminClock(message.createdAt)}
                  </span>
                  {message.body}
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-start gap-2 text-[13px] leading-snug text-ink-2">
              <IconLock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Los mensajes se conservan solo mientras el reporte siga abierto.
            </p>
          </div>
        ) : null}
      </div>

      {isOpen ? (
        <div className="card p-5">
          <h3 className="text-lg font-bold tracking-[-0.02em]">Resolver</h3>
          <p className="mt-1 text-sm leading-snug text-ink-2">La única medida disponible es cerrar la cuenta.</p>
          <div className="mt-4 grid gap-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                mutation.reset();
                setDialog("close");
              }}
            >
              <IconUserOff className="size-5 shrink-0" aria-hidden="true" />
              Cerrar la cuenta
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                mutation.reset();
                setDialog("dismiss");
              }}
            >
              Descartar el reporte
            </button>
          </div>
        </div>
      ) : null}

      {dialog === "close" ? (
        <CloseAccountDialog
          ownerLabel={report.reported.label}
          pending={mutation.isPending}
          errorCode={errorCode}
          onConfirm={(reason) => mutation.mutate({ action: "CLOSE_ACCOUNT", reason })}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "dismiss" ? (
        <DismissDialog
          pending={mutation.isPending}
          errorCode={errorCode}
          onConfirm={(note) => mutation.mutate(note ? { action: "DISMISS", note } : { action: "DISMISS" })}
          onClose={() => setDialog(null)}
        />
      ) : null}
    </section>
  );
}
