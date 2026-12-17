"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { getReport } from "@/actions/admin/get-report";
import { getReports } from "@/actions/admin/get-reports";
import { EmptySolidIcon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/notice/notice";
import type { ReportQueueItem, ReportStatus } from "@/interfaces/moderation";
import { queryKeys } from "@/lib/query-keys";
import { errorMessage } from "@/utils/error-messages";
import { ReportDetail } from "./report-detail";
import { ReportsQueue } from "./reports-queue";

interface ReportsAdminProps {
  status: ReportStatus;
  initialOpen: ReportQueueItem[];
  initialResolved: ReportQueueItem[];
}

const activeChip = "chip border-accent bg-accent text-on-accent";

function useReports(status: ReportStatus, initialData: ReportQueueItem[]) {
  return useQuery({
    queryKey: queryKeys.adminReports(status),
    queryFn: async () => {
      const result = await getReports(status);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData,
  });
}

export function ReportsAdmin({ status, initialOpen, initialResolved }: ReportsAdminProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const open = useReports("OPEN", initialOpen);
  const resolved = useReports("RESOLVED", initialResolved);
  const items = status === "OPEN" ? open.data : resolved.data;
  const selected = items.find((item) => item.id === selectedId) ?? items[0] ?? null;
  const detail = useQuery({
    queryKey: queryKeys.adminReport(selected?.id ?? ""),
    queryFn: async () => {
      const result = await getReport(selected?.id ?? "");
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    enabled: selected !== null,
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.25rem]">Reportes</h1>
        {status === "OPEN" && open.data.length > 0 ? (
          <p className="text-[15px] text-ink-2">
            {open.data.length} {open.data.length === 1 ? "abierto" : "abiertos"} · objetivo de respuesta: 48 h
          </p>
        ) : null}
      </div>

      {notice ? (
        <Notice tone="success" className="mt-5">
          {notice}
        </Notice>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
        <section aria-labelledby="rq-title">
          <h2 id="rq-title" className="sr-only">
            Cola de reportes
          </h2>
          <div className="mb-3 flex gap-2" role="tablist" aria-label="Estado">
            <Link role="tab" aria-selected={status === "OPEN"} href="/admin/reports" className={status === "OPEN" ? activeChip : "chip"}>
              Abiertos · {open.data.length}
            </Link>
            <Link
              role="tab"
              aria-selected={status === "RESOLVED"}
              href="/admin/reports?status=resolved"
              className={status === "RESOLVED" ? activeChip : "chip"}
            >
              Resueltos
            </Link>
          </div>
          {items.length > 0 ? <ReportsQueue status={status} items={items} selectedId={selected?.id ?? null} onSelect={setSelectedId} /> : null}
        </section>

        {selected ? (
          detail.data ? (
            <ReportDetail
              key={detail.data.id}
              report={detail.data}
              onResolved={(message) => {
                setNotice(message);
                setSelectedId(null);
                void open.refetch();
                void resolved.refetch();
                void detail.refetch();
              }}
            />
          ) : detail.isError ? (
            <Notice tone="error">{errorMessage(detail.error.message)}</Notice>
          ) : null
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
            <EmptySolidIcon className="size-16 text-accent" />
            <h2 className="text-xl font-bold">{status === "OPEN" ? "No hay reportes abiertos" : "No hay reportes resueltos"}</h2>
            <p className="max-w-sm text-[15px] text-ink-2">
              {status === "OPEN" ? "Los reportes nuevos aparecerán aquí." : "Los reportes que resuelvas aparecerán aquí."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
