"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getVerificationQueue } from "@/actions/admin/get-verification-queue";
import { EmptySolidIcon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/notice/notice";
import type { VerificationQueueItem } from "@/interfaces/verification";
import { queryKeys } from "@/lib/query-keys";
import { DocumentViewer } from "./document-viewer";
import { Queue } from "./queue";
import { ReviewPanel } from "./review-panel";

export function VerificationAdmin({ initialQueue }: { initialQueue: VerificationQueueItem[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const queue = useQuery({
    queryKey: queryKeys.adminVerification,
    queryFn: async () => {
      const result = await getVerificationQueue();
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialQueue,
  });
  const items = queue.data;
  const selected = items.find((item) => item.id === selectedId) ?? items[0] ?? null;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.25rem]">Verificación</h1>
        {items.length > 0 ? (
          <p className="text-[15px] text-ink-2">
            {items.length} {items.length === 1 ? "pendiente" : "pendientes"} · objetivo de respuesta: 48 h
          </p>
        ) : null}
      </div>

      {notice ? (
        <Notice tone="success" className="mt-5">
          {notice}
        </Notice>
      ) : null}

      {selected ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
          <Queue items={items} selectedId={selected.id} onSelect={setSelectedId} />
          <section aria-labelledby="review-title" className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] xl:items-start">
            <h2 id="review-title" className="sr-only">
              Revisión
            </h2>
            <DocumentViewer key={`viewer-${selected.id}`} document={selected} />
            <ReviewPanel
              key={`review-${selected.id}`}
              document={selected}
              onReviewed={(message) => {
                setNotice(message);
                setSelectedId(null);
                void queue.refetch();
              }}
            />
          </section>
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
          <EmptySolidIcon className="size-16 text-accent" />
          <h2 className="text-xl font-bold">No hay documentos por revisar</h2>
          <p className="max-w-sm text-[15px] text-ink-2">Cuando un dueño suba un carné o un pedigrí, aparecerá aquí.</p>
        </div>
      )}
    </div>
  );
}
