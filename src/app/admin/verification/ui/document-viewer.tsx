"use client";

import { IconExternalLink, IconFileText, IconRotateClockwise, IconZoomIn, IconZoomOut } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import { getDocumentFile } from "@/actions/admin/get-document-file";
import { Notice } from "@/components/ui/notice/notice";
import type { VerificationQueueItem } from "@/interfaces/verification";
import { documentTypeLabel } from "@/utils/document-file";
import { errorMessage } from "@/utils/error-messages";

const toolClass = "flex size-11 items-center justify-center rounded-full hover:bg-ivory disabled:opacity-50";
const linkLifetimeMs = 4 * 60 * 1000;

export function DocumentViewer({ document }: { document: VerificationQueueItem }) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const file = useQuery({
    queryKey: ["admin", "document-file", document.id],
    queryFn: async () => {
      const result = await getDocumentFile(document.id);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    staleTime: linkLifetimeMs,
    refetchInterval: linkLifetimeMs,
  });
  const isImage = document.format === "IMAGE";
  const title = `${documentTypeLabel(document.type)} de ${document.dog.name}`;

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <p className="flex items-center gap-2 text-[15px] font-semibold">
          <IconFileText className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
          {title}
          {isImage ? "" : " · PDF"}
        </p>
        <div className="flex items-center gap-1">
          {isImage ? (
            <>
              <button type="button" className={toolClass} aria-label="Alejar" disabled={zoom <= 0.5} onClick={() => setZoom((value) => value - 0.25)}>
                <IconZoomOut className="size-5" aria-hidden="true" />
              </button>
              <button type="button" className={toolClass} aria-label="Acercar" disabled={zoom >= 3} onClick={() => setZoom((value) => value + 0.25)}>
                <IconZoomIn className="size-5" aria-hidden="true" />
              </button>
              <button type="button" className={toolClass} aria-label="Rotar" onClick={() => setRotation((value) => (value + 90) % 360)}>
                <IconRotateClockwise className="size-5" aria-hidden="true" />
              </button>
            </>
          ) : null}
          {file.data ? (
            <a href={file.data.url} target="_blank" rel="noreferrer" className={toolClass} aria-label="Abrir en otra pestaña">
              <IconExternalLink className="size-5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
      <div className="overflow-auto bg-ivory p-4 sm:p-6">
        {file.isError ? <Notice tone="error">{errorMessage(file.error.message)}</Notice> : null}
        {file.data && isImage ? (
          <Image
            src={file.data.url}
            alt={title}
            width={1200}
            height={1600}
            unoptimized
            className="doc-paper mx-auto h-auto max-w-xl origin-center transition-transform"
            style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
          />
        ) : null}
        {file.data && !isImage ? <iframe src={file.data.url} title={title} className="doc-paper mx-auto block h-[70vh] w-full max-w-xl" /> : null}
      </div>
    </div>
  );
}
