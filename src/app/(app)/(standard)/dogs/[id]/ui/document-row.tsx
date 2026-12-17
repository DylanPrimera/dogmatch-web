import { IconAlertCircle, IconClock, IconFileText, IconMail } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge/badge";
import type { DocumentSummary } from "@/interfaces/verification";
import { todayInBogota } from "@/utils/dog-dates";
import { attemptsLabel, documentTypeLabel } from "@/utils/document-file";
import { longDate } from "@/utils/moderation-dates";

function Approved({ document }: { document: DocumentSummary }) {
  if (!document.validUntil) return null;
  if (document.validUntil < todayInBogota()) {
    return <p className="mt-1 text-sm text-ink-2">Venció el {longDate(document.validUntil)}. Sube uno nuevo para que vuelva a contar.</p>;
  }
  return <p className="mt-1 text-sm text-ink-2">Vale hasta el {longDate(document.validUntil)}. Después de esa fecha deja de contar.</p>;
}

function StatusBadge({ document }: { document: DocumentSummary }) {
  if (document.status === "APPROVED") {
    return document.validUntil && document.validUntil < todayInBogota() ? <Badge tone="pending">Vencido</Badge> : <Badge tone="verified">Aprobado</Badge>;
  }
  if (document.status === "PENDING") {
    return (
      <Badge tone="pending">
        <IconClock className="size-4 shrink-0" aria-hidden="true" />
        En revisión
      </Badge>
    );
  }
  return (
    <Badge tone="rejected">
      <IconAlertCircle className="size-4 shrink-0" aria-hidden="true" />
      Rechazado
    </Badge>
  );
}

export function DocumentRow({ document, supportEmail }: { document: DocumentSummary; supportEmail: string }) {
  return (
    <li className="rounded-xl border border-line bg-paper p-4">
      <div className="flex items-start gap-3">
        <IconFileText className="mt-0.5 size-6 shrink-0 text-ink-2" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold">{documentTypeLabel(document.type)}</h3>
            <StatusBadge document={document} />
          </div>
          {document.status === "APPROVED" ? <Approved document={document} /> : null}
          {document.status === "PENDING" ? (
            <p className="mt-1 text-sm text-ink-2">Un administrador lo está revisando. Respondemos en unas 48 horas.</p>
          ) : null}
          {document.status === "REJECTED" ? (
            <>
              <p className="mt-1 text-sm text-ink">Motivo: {document.rejectionReason}</p>
              {document.exhausted ? (
                <>
                  <p className="mt-1 text-sm text-ink-2">
                    Ya usaste las 3 veces que se puede volver a subir este documento, además de la primera subida. Si crees que es un error,
                    escríbenos por correo y lo revisamos.
                  </p>
                  <a
                    href={`mailto:${supportEmail}`}
                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline"
                  >
                    <IconMail className="size-5 shrink-0" aria-hidden="true" />
                    Escribir por correo
                  </a>
                </>
              ) : (
                <p className="mt-1 text-sm text-ink-2">
                  Sube otro documento para volver a pedir la revisión.{" "}
                  <span className="font-semibold text-ink">{attemptsLabel(document.attemptsLeft)}</span>
                </p>
              )}
            </>
          ) : null}
        </div>
      </div>
    </li>
  );
}
